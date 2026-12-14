"use client";
import { useCopy } from "@/i18n/copy";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import useLoaderDone from "@/hooks/use-loader-done";
import styles from "./BusinessIncome.module.css";

gsap.registerPlugin(useGSAP, DrawSVGPlugin, MotionPathPlugin);

/** Records arrive, the pencil writes, and the open book settles between loops. */
export default function BusinessIncomeAnimator({ children }) {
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
        const left = find("[data-desk-left]");
        const right = find("[data-desk-right]");
        const slips = find("[data-desk-slip]");
        const flights = find("[data-desk-flight]");
        const pen = find("[data-desk-pen]");
        const check = find("[data-desk-check]");
        const master = gsap.timeline({ paused: true });
        master
          .from(
            find("[data-desk-book]"),
            { opacity: 0, y: 14, duration: 0.65, ease: "power3.out" },
            0,
          )
          .from(
            find("[data-desk-receipts],[data-desk-calculator],[data-desk-coffee]"),
            { opacity: 0, y: 10, duration: 0.5, stagger: 0.1, ease: "power3.out" },
            0.15,
          )
          .from(pen, { opacity: 0, duration: 0.4 }, 0.5)
          .from(find("[data-desk-spark]"), { opacity: 0, duration: 0.4 }, 0.5);

        const loop = gsap.timeline({ repeat: -1, repeatDelay: 1.8 });
        loop
          .set([...left, ...right, ...check], { drawSVG: "0%" }, 0)
          .set(slips, { x: 128, y: 128, opacity: 0 }, 0);
        slips.forEach((slip, i) => {
          const t = 0.2 + i * 1.2;
          const y = 253 + i * 18;
          loop
            .to(slip, { opacity: 1, duration: 0.12 }, t)
            .to(
              slip,
              {
                motionPath: { path: flights[i].getAttribute("d") },
                rotation: -8 + i * 3,
                duration: 0.65,
                ease: "power2.inOut",
              },
              t,
            )
            .to(slip, { opacity: 0, duration: 0.18 }, t + 0.48)
            .to(left[i], { drawSVG: "100%", duration: 0.4, ease: "power2.out" }, t + 0.4)
            .to(pen, { x: 313, y, duration: 0.18, ease: "power2.inOut" }, t + 0.35)
            .to(
              pen,
              {
                motionPath: { path: right[i].getAttribute("d") },
                duration: 0.5,
                ease: "none",
              },
              t + 0.53,
            )
            .to(right[i], { drawSVG: "100%", duration: 0.5, ease: "none" }, t + 0.53);
        });
        loop
          .to(pen, { x: 453, y: 344, duration: 0.45, ease: "power2.inOut" }, 7.5)
          .to(check, { drawSVG: "100%", duration: 0.4, ease: "power2.out" }, 7.7)
          .fromTo(
            find("[data-desk-steam]"),
            { opacity: 0.2, y: 0 },
            { opacity: 0.55, y: -6, duration: 1.6, repeat: 3, yoyo: true, ease: "sine.inOut" },
            0,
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
    <figure ref={root} className={styles.figure} data-business-income>
      {children}
      <figcaption className="sr-only">
        {copy(
          "Illustration: income documents arrive on an open accounting book while a pencil writes the overview, beside a calculator and a cup of coffee. Six entries are recorded and checked.",
        )}
      </figcaption>
    </figure>
  );
}
