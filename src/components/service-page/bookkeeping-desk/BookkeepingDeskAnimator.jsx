"use client";
import { useCopy } from "@/i18n/copy";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import useLoaderDone from "@/hooks/use-loader-done";
import styles from "./BookkeepingDesk.module.css";

gsap.registerPlugin(useGSAP, DrawSVGPlugin);

const CYCLE = 9;
/* When each receipt line is entered, matched and ticked. */
const ROWS_TIMING = [0.5, 1.7, 2.9, 4.1];

/** Receipt lines are entered, matched to the bank, reconciled and filed away. */
export default function BookkeepingDeskAnimator({ children }) {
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
        const marks = find("[data-book-mark]");
        const entries = find("[data-book-entry]");
        const links = find("[data-book-link]");
        const ticks = find("[data-book-tick]");
        const months = find("[data-book-month]");
        const badge = find("[data-book-badge]");
        const copy = find("[data-book-copy]");
        const box = find("[data-book-box]");

        const master = gsap.timeline({ paused: true });
        master
          .from(
            find("[data-book-ledger],[data-book-receipt],[data-book-bank]"),
            { opacity: 0, y: 14, duration: 0.6, stagger: 0.1, ease: "power3.out" },
            0,
          )
          .from(
            find("[data-book-strip],[data-book-box],[data-book-spark]"),
            { opacity: 0, y: 8, duration: 0.5, stagger: 0.1, ease: "power3.out" },
            0.2,
          );

        const loop = gsap.timeline({ repeat: -1 });
        loop
          .set(marks, { scaleX: 0, transformOrigin: "0% 50%" }, 0)
          .set([...entries, ...links], { drawSVG: "0%" }, 0)
          .set(ticks, { scale: 0, transformOrigin: "50% 50%" }, 0)
          .set(badge, { opacity: 0, scale: 0.85, transformOrigin: "50% 50%" }, 0)
          .set(copy, { x: 92, y: 240, scale: 1, rotation: 0, opacity: 0 }, 0)
          .set(months, { opacity: 0 }, 0);

        // The year fills month by month across the cycle.
        months.forEach((m, i) => loop.to(m, { opacity: 1, duration: 0.25 }, 0.3 + i * 0.55));

        ROWS_TIMING.forEach((t, i) => {
          loop
            .to(marks[i], { scaleX: 1, duration: 0.35, ease: "power2.out" }, t)
            .to(entries[i], { drawSVG: "100%", duration: 0.45, ease: "power2.out" }, t + 0.3)
            .to(links[i], { drawSVG: "100%", duration: 0.4, ease: "power1.inOut" }, t + 0.65)
            .to(ticks[i], { scale: 1, duration: 0.35, ease: "back.out(2.4)" }, t + 0.95);
        });
        loop
          .to(badge, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(2)" }, 5.4)
          .to(copy, { opacity: 1, duration: 0.15 }, 6)
          .to(
            copy,
            {
              x: 115,
              y: 384,
              rotation: -8,
              scale: 0.7,
              duration: 0.8,
              ease: "power2.in",
            },
            6,
          )
          .to(copy, { opacity: 0, duration: 0.15 }, 6.7)
          .to(box, { y: 4, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.out" }, 6.8)
          .to([...marks, ...ticks, badge], { opacity: 0, duration: 0.4 }, CYCLE - 0.6)
          .to([...entries, ...links], { drawSVG: "0%", duration: 0.4 }, CYCLE - 0.6)
          .to(months, { opacity: 0, duration: 0.4 }, CYCLE - 0.6)
          .set([...marks, ...ticks, badge], { opacity: 1 }, CYCLE);
        master.add(loop, 0.7);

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
    <figure ref={root} className={styles.figure} data-bookkeeping-desk>
      {children}
      <figcaption className="sr-only">
        {copy(
          "Illustration: lines from a receipt are entered in the books as sales, supplies, phone and fuel, each entry is matched to the bank statement and the books are marked reconciled. The receipt is filed in a box of records kept for six years, while the months of the year fill in one by one.",
        )}
      </figcaption>
    </figure>
  );
}
