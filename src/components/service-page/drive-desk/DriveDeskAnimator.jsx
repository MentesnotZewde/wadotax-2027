"use client";
import { useCopy } from "@/i18n/copy";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import useLoaderDone from "@/hooks/use-loader-done";
import styles from "./DriveDesk.module.css";

gsap.registerPlugin(useGSAP, DrawSVGPlugin);

const STEP = 3.6; // seconds per list item

/**
 * The taxi drives on (city, road marks, wheels) while the card steps through
 * the six things we handle; the matching row of the list beside the graphic
 * is marked with data-active as each step plays. Plays only on screen in a
 * visible tab, after the loader; reduced motion and no-JS keep the still.
 */
export default function DriveDeskAnimator({ children }) {
  const copy = useCopy();

  const root = useRef(null);
  const ready = useLoaderDone();

  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = root.current;
        const find = gsap.utils.selector(el);
        const panels = find("[data-dt-panel]");
        // The list rows this graphic illustrates (same section, same order).
        const rows = [...(el.closest("section")?.querySelectorAll("[data-handle-item]") ?? [])];
        const mark = (i) => rows.forEach((r, k) => r.toggleAttribute("data-active", k === i));

        // The drive: runs all the time the graphic plays.
        const drive = gsap.timeline({ paused: true });
        drive
          .to(find("[data-dt-city]"), { x: -560, duration: 16, ease: "none", repeat: -1 }, 0)
          .fromTo(
            find("[data-dt-dash]"),
            { strokeDashoffset: 0 },
            { strokeDashoffset: -40, duration: 0.5, ease: "none", repeat: -1 },
            0,
          )
          .to(
            find("[data-dt-car]"),
            { y: -1.4, duration: 0.28, ease: "sine.inOut", yoyo: true, repeat: -1 },
            0,
          );
        find("[data-dt-wheel]").forEach((w) =>
          drive.to(
            w,
            {
              rotation: 360,
              svgOrigin: `${w.dataset.cx} 410`,
              duration: 0.7,
              ease: "none",
              repeat: -1,
            },
            0,
          ),
        );

        // The six steps.
        const steps = gsap.timeline({ repeat: -1 });
        steps.set(panels, { autoAlpha: 0 }, 0);
        panels.forEach((panel, i) => {
          const t = i * STEP;
          const inside = gsap.utils.selector(panel);
          // Not every panel has every kind of part; skip the empty ones.
          const part = (sel, from, to, at) => {
            const els = inside(sel);
            if (els.length) steps.fromTo(els, from, to, at);
          };
          steps
            .call(mark, [i], t)
            .fromTo(
              panel,
              { autoAlpha: 0, y: 10 },
              { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out" },
              t,
            );
          part(
            "[data-dt-pop]",
            { autoAlpha: 0, y: 8 },
            { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.12, ease: "power2.out" },
            t + 0.2,
          );
          part(
            "[data-dt-bar]",
            { scaleX: 0, transformOrigin: "0% 50%" },
            { scaleX: 1, duration: 0.7, stagger: 0.12, ease: "power2.out" },
            t + 0.5,
          );
          part(
            "[data-dt-stamp]",
            { autoAlpha: 0, scale: 1.5, transformOrigin: "50% 50%" },
            { autoAlpha: 1, scale: 1, duration: 0.45, ease: "back.out(2)" },
            t + 1,
          );
          inside("[data-dt-draw]").forEach((d, k) =>
            steps.fromTo(
              d,
              { drawSVG: "0%" },
              { drawSVG: d.dataset.to || "100%", duration: 0.8, ease: "power2.out" },
              t + 1.1 + k * 0.2,
            ),
          );
          steps.to(panel, { autoAlpha: 0, y: -8, duration: 0.3 }, t + STEP - 0.3);
        });
        steps.to({}, { duration: 0.01 }, panels.length * STEP);
        steps.pause();

        let visible = false;
        const update = () => {
          const on = visible && !document.hidden;
          drive[on ? "play" : "pause"]();
          steps[on ? "play" : "pause"]();
        };
        const observer = new IntersectionObserver(
          ([entry]) => {
            visible = entry.isIntersecting;
            update();
          },
          { threshold: 0.2 },
        );
        observer.observe(el);
        document.addEventListener("visibilitychange", update);
        return () => {
          observer.disconnect();
          document.removeEventListener("visibilitychange", update);
          rows.forEach((r) => r.removeAttribute("data-active"));
        };
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  return (
    <figure ref={root} className={styles.figure} data-drive-desk>
      {children}
      <figcaption className="sr-only">
        {copy(
          "Illustration: a yellow taxi drives through the city while a card steps through what we handle for drivers: platform income reported on the T2125, a logbook giving the business-use share of the vehicle (sample 27,000 of 30,000 km, 90%), fuel, insurance, repairs and lease claimed at that share, the business part of the phone and data bill, GST/HST registration and returns, and the logbook and receipts kept ready for a CRA review.",
        )}
      </figcaption>
    </figure>
  );
}
