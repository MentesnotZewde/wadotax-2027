"use client";
import { useCopy } from "@/i18n/copy";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useGSAP } from "@gsap/react";
import useLoaderDone from "@/hooks/use-loader-done";
import styles from "./HeroRibbon.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin);

// Original curve (1440 × 200 space), same direction as the inspiration: it
// starts low on the left, sweeps up under the people illustration and
// flattens out to the right.
const CURVE = "M-60 170C260 100 560 62 860 54C1100 48 1300 54 1500 68";
// The text path keeps going off-screen so incoming words are already laid out.
const TEXT_CURVE = `${CURVE}L4800 200`;
const HEIGHT = 200; // viewBox height
const STROKE = 64; // band thickness in viewBox units
// Highest point of the band's top edge (curve minimum minus half the stroke).
const BAND_TOP = 18;
const GAP = 14; // px kept clear between the people and the ribbon
// Verified service names (old-site services section) plus the hero eyebrow.
const UNIT =
  "PERSONAL TAX • BUSINESS TAX • CORPORATE TAX • BOOKKEEPING • CRA SUPPORT • A HUMAN APPROACH • ";
const SPEED = 60; // px of text per second

/**
 * Navy ribbon under the hero illustration (after two26.studio's hero marquee):
 * once the loader is done and it scrolls into view, the ribbon draws in from
 * right to left while revealing the words, which then loop along the curve.
 * Pauses offscreen, in background tabs and with the hero's pause button.
 * Reduced motion and no-JS: the full ribbon with still text.
 */
export default function HeroRibbon() {
  const copy = useCopy();
  const root = useRef(null);
  const ready = useLoaderDone();

  // Tuck the ribbon up under the scene, stopping GAP px below the people, on
  // every screen size (the scene's spare space differs between breakpoints).
  useEffect(() => {
    const el = root.current;
    const svg = el.querySelector("svg");
    const scene = el.previousElementSibling;
    const people = document.querySelector("[data-people-parallax]")?.parentElement;
    if (!scene || !people) return;
    const band = el.querySelector("[data-ribbon-band]");
    const length = band.getTotalLength();
    const place = () => {
      const svgBox = svg.getBoundingClientRect();
      const box = el.getBoundingClientRect();
      const scale = svgBox.width / 1440;
      const sceneBottom = scene.getBoundingClientRect().bottom;
      const peopleBottom = people.getBoundingClientRect().bottom;
      const pull = peopleBottom + GAP - BAND_TOP * scale - sceneBottom;
      // Lowest point of the band within the visible width (narrow screens show
      // only the middle of the curve), so no empty space is left under it.
      let lowest = 0;
      for (let i = 0; i <= 64; i += 1) {
        const point = band.getPointAtLength((length * i) / 64);
        const x = svgBox.left + point.x * scale;
        if (x >= box.left && x <= box.right) lowest = Math.max(lowest, point.y);
      }
      const spare = (HEIGHT - lowest - STROKE / 2) * scale;
      el.style.setProperty("--ribbon-pull", `${Math.min(0, pull).toFixed(1)}px`);
      el.style.setProperty("--ribbon-trim", `${-Math.max(0, spare - 4).toFixed(1)}px`);
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(scene);
    observer.observe(people);
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = root.current;
        const band = el.querySelector("[data-ribbon-band]");
        const mask = el.querySelector("[data-ribbon-mask]");
        const words = el.querySelector("[data-ribbon-words]");
        const textPath = el.querySelector("textPath");
        const unit = el.querySelector("[data-ribbon-unit]");
        gsap.set([band, mask], { drawSVG: "100% 100%" });
        if (!ready) return;

        const unitLength = unit.getComputedTextLength() || 2400;
        const loop = gsap.fromTo(
          textPath,
          { attr: { startOffset: 0 } },
          {
            attr: { startOffset: -unitLength },
            duration: unitLength / SPEED,
            ease: "none",
            repeat: -1,
            paused: true,
          },
        );

        const scene = document.querySelector("[data-people-scene]");
        let visible = false;
        const sync = () => {
          const paused = scene?.hasAttribute("data-people-paused");
          loop.paused(!visible || paused || document.hidden);
        };
        const observer = new MutationObserver(sync);
        if (scene)
          observer.observe(scene, { attributes: true, attributeFilter: ["data-people-paused"] });

        gsap.to([band, mask], {
          drawSVG: "0% 100%",
          duration: 1.3,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          // Drop the mask once revealed; it is costly to keep compositing.
          onComplete: () => words.removeAttribute("mask"),
        });
        ScrollTrigger.create({
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => {
            visible = self.isActive;
            sync();
          },
          onRefresh: (self) => {
            visible = self.isActive;
            sync();
          },
        });
        document.addEventListener("visibilitychange", sync);
        return () => {
          observer.disconnect();
          document.removeEventListener("visibilitychange", sync);
          words.setAttribute("mask", "url(#hero-ribbon-mask)");
        };
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  return (
    <div ref={root} className={styles.ribbon} aria-hidden="true">
      <svg viewBox={`0 0 1440 ${HEIGHT}`} className={styles.svg} focusable="false">
        <defs>
          <path id="hero-ribbon-curve" d={TEXT_CURVE} fill="none" />
          <mask id="hero-ribbon-mask" maskUnits="userSpaceOnUse">
            <path
              data-ribbon-mask
              d={CURVE}
              fill="none"
              stroke="#fff"
              strokeWidth="100"
              strokeLinecap="round"
            />
          </mask>
        </defs>
        <path data-ribbon-band d={CURVE} strokeWidth={STROKE} className={styles.band} />
        <g data-ribbon-words mask="url(#hero-ribbon-mask)">
          <text className={styles.text} dominantBaseline="central">
            <textPath href="#hero-ribbon-curve" startOffset="0">
              <tspan data-ribbon-unit>{copy(UNIT)}</tspan>
              <tspan>{copy(UNIT)}</tspan>
              <tspan>{copy(UNIT)}</tspan>
            </textPath>
          </text>
        </g>
      </svg>
    </div>
  );
}
