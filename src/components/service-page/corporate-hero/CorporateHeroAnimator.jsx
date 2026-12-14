"use client";
import { useCopy } from "@/i18n/copy";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import useLoaderDone from "@/hooks/use-loader-done";
import styles from "./CorporateHero.module.css";

gsap.registerPlugin(useGSAP, DrawSVGPlugin);

/** The server-rendered map and completed return are also the static fallback. */
export default function CorporateHeroAnimator({ children }) {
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
        const master = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });

        master
          .from(find("[data-canada-map]"), { opacity: 0, y: 12, duration: 0.85 }, 0)
          .from(find("[data-t2-document]"), { opacity: 0, y: 24, duration: 0.75 }, 0.2)
          .from(find("[data-toronto-marker]"), { opacity: 0, duration: 0.5 }, 0.65)
          .from(find("[data-map-route]"), { opacity: 0, duration: 0.4 }, 0.8);

        const loop = gsap.timeline({
          repeat: -1,
          repeatDelay: 1.8,
          defaults: { ease: "power2.inOut" },
        });
        const checks = find("[data-t2-check]");
        loop.set(checks, { drawSVG: "0%" }, 0);

        // SVG-coordinate transforms scale with the viewBox, including during a resize.
        find("[data-corporate-slip]").forEach((slip, index) => {
          const at = 0.2 + index * 0.45;
          loop
            .set(
              slip,
              { x: 0, y: 0, rotation: 0, scale: 1, opacity: 0, transformOrigin: "50% 50%" },
              at,
            )
            .to(slip, { opacity: 1, duration: 0.18 }, at)
            .to(
              slip,
              {
                keyframes: [
                  { x: -85, y: -25, rotation: -10, duration: 0.6 },
                  { x: -180, y: 58, rotation: -18, duration: 0.65 },
                ],
              },
              at,
            )
            .to(slip, { opacity: 0, scale: 0.55, duration: 0.25 }, at + 1);
        });

        loop
          .to(checks, { drawSVG: "100%", duration: 0.35, stagger: 0.2 }, 1.9)
          .fromTo(
            find("[data-t2-seal]"),
            { scale: 0.92, svgOrigin: "223 386" },
            { scale: 1, duration: 0.5, ease: "back.out(1.4)" },
            2.4,
          )
          .fromTo(
            find("[data-pin-halo]"),
            { scale: 0.7, opacity: 0.5, transformOrigin: "50% 50%" },
            { scale: 1.65, opacity: 0, duration: 2.1, ease: "sine.out" },
            0,
          );
        master.add(loop, 1.1);

        let visible = false;
        const update = () => {
          if (visible && !document.hidden) master.play();
          else master.pause();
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
        };
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  return (
    <figure ref={root} className={styles.figure} data-corporate-art>
      {children}
      <figcaption className="sr-only">
        {copy(
          "Illustration: a map of Canada with Ontario highlighted and Toronto marked, beside a T2 corporate tax return. Supporting documents come together and the return is checked.",
        )}
      </figcaption>
    </figure>
  );
}
