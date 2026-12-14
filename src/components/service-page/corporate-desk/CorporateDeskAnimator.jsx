"use client";
import { useCopy } from "@/i18n/copy";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import useLoaderDone from "@/hooks/use-loader-done";
import styles from "./CorporateDesk.module.css";

gsap.registerPlugin(useGSAP, DrawSVGPlugin);

/* Box centres inside the T2 (matches ROW_Y in CorporateDesk.jsx). */
const TARGETS = [
  { x: 216, y: 226 },
  { x: 218, y: 274 },
  { x: 220, y: 322 },
];
/* Where the timeline dot sits after each record, then at filing (x units). */
const DOT_STEPS = [175, 280, 385];
const YEAR_END = 70;
const FILED_AT = 420;

/** Records go into the T2, the year-end clock runs, and the return is filed in time. */
export default function CorporateDeskAnimator({ children }) {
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
        const papers = find("[data-corp-paper]");
        const checks = find("[data-corp-check]");
        const dot = find("[data-corp-dot]");
        const progress = find("[data-corp-progress]");
        const band = find("[data-corp-band]");
        const stamp = find("[data-corp-stamp]");
        const rest = (p) => ({
          x: Number(p.dataset.x),
          y: Number(p.dataset.y),
          rotation: Number(p.dataset.r),
          scale: 1,
        });

        const master = gsap.timeline({ paused: true });
        master
          .from(
            find("[data-corp-t2]"),
            { opacity: 0, y: 14, duration: 0.65, ease: "power3.out" },
            0,
          )
          .from(
            find("[data-corp-timeline]"),
            { opacity: 0, y: -8, duration: 0.5, ease: "power3.out" },
            0.1,
          )
          .from(
            find("[data-corp-calc],[data-corp-spark]"),
            { opacity: 0, y: 10, duration: 0.5, stagger: 0.1, ease: "power3.out" },
            0.25,
          );

        const loop = gsap.timeline({ repeat: -1, repeatDelay: 0.3 });
        loop
          .set(checks, { drawSVG: "0%" }, 0)
          .set(progress, { drawSVG: "0%" }, 0)
          .set(dot, { x: YEAR_END }, 0)
          .set(stamp, { opacity: 0, scale: 1.6 }, 0)
          .set(band, { opacity: 0.25 }, 0);
        papers.forEach((p) => loop.set(p, { ...rest(p), opacity: 1 }, 0));

        papers.forEach((p, i) => {
          const t = 0.5 + i * 1.6;
          const done = DOT_STEPS[i];
          loop
            .to(p, { y: rest(p).y - 12, duration: 0.3, ease: "power2.out" }, t)
            .to(
              p,
              {
                x: TARGETS[i].x,
                y: TARGETS[i].y,
                rotation: 0,
                scale: 0.3,
                duration: 0.75,
                ease: "power2.inOut",
              },
              t + 0.3,
            )
            .to(p, { opacity: 0, duration: 0.2 }, t + 0.85)
            .to(checks[i], { drawSVG: "100%", duration: 0.35, ease: "power2.out" }, t + 1)
            .to(dot, { x: done, duration: 1.3, ease: "power1.inOut" }, t + 0.2)
            .to(
              progress,
              {
                drawSVG: `${((done - YEAR_END) / (FILED_AT - YEAR_END)) * 100}%`,
                duration: 1.3,
                ease: "power1.inOut",
              },
              t + 0.2,
            );
        });
        loop
          .to(band, { opacity: 0.7, duration: 0.4, yoyo: true, repeat: 1 }, 2.4)
          .to(dot, { x: FILED_AT, duration: 0.6, ease: "power2.out" }, 5.4)
          .to(progress, { drawSVG: "100%", duration: 0.6, ease: "power2.out" }, 5.4)
          .to(stamp, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(2.2)" }, 6)
          .to({}, { duration: 2 }, 6.45)
          .to(stamp, { opacity: 0, duration: 0.35 }, 8.45)
          .to(checks, { drawSVG: "0%", duration: 0.35 }, 8.45)
          .to(progress, { drawSVG: "0%", duration: 0.5, ease: "power2.inOut" }, 8.45)
          .to(dot, { x: YEAR_END, duration: 0.5, ease: "power2.inOut" }, 8.45);
        papers.forEach((p) =>
          loop.set(p, { ...rest(p), opacity: 0 }, 8.45).to(p, { opacity: 1, duration: 0.4 }, 8.55),
        );
        master.add(loop, 0.8);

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
    <figure ref={root} className={styles.figure} data-corporate-desk>
      {children}
      <figcaption className="sr-only">
        {copy(
          "Illustration: financial statements, schedules and shareholder details go into a T2 corporation return one by one, while a timeline runs from the year end past the balance due date. The return is stamped filed before the six-month T2 due date.",
        )}
      </figcaption>
    </figure>
  );
}
