"use client";
import { useCopy } from "@/i18n/copy";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import useLoaderDone from "@/hooks/use-loader-done";
import styles from "./GstHero.module.css";

gsap.registerPlugin(useGSAP, DrawSVGPlugin);

/** Records arrive, the machine works through the sample, and a summary prints. */
export default function GstHeroAnimator({ children }) {
  const copy = useCopy();

  const root = useRef(null);
  const ready = useLoaderDone();

  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const element = root.current;
        const q = gsap.utils.selector(element);
        const master = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
        master
          .from(q("[data-gst-machine]"), { y: 22, opacity: 0, duration: 0.75 }, 0)
          .from(q("[data-gst-sales]"), { x: -18, y: 16, opacity: 0, duration: 0.65 }, 0.15)
          .from(q("[data-gst-expenses]"), { x: 18, y: 12, opacity: 0, duration: 0.65 }, 0.3)
          .from(q("[data-gst-calendar]"), { y: 16, opacity: 0, duration: 0.65 }, 0.45);

        const loop = gsap.timeline({ repeat: -1, repeatDelay: 2 });
        const displays = q("[data-gst-display]");
        const print = q("[data-gst-print]");
        const check = q("[data-gst-check]");
        const display = (name, at) => {
          loop
            .to(displays, { opacity: 0, duration: 0.14 }, at)
            .to(q(`[data-gst-display='${name}']`), { opacity: 1, duration: 0.2 }, at + 0.14);
        };
        const press = (name, at) => {
          loop
            .to(q(`[data-gst-key='${name}']`), { y: 2.2, duration: 0.13, ease: "power1.in" }, at)
            .to(
              q(`[data-gst-key='${name}']`),
              { y: 0, duration: 0.2, ease: "power2.out" },
              at + 0.13,
            );
        };

        loop
          .set(print, { y: 206, opacity: 1 }, 0)
          .set(check, { drawSVG: "0%" }, 0)
          .fromTo(
            q("[data-gst-period-mark]"),
            { scale: 0.8, svgOrigin: "422 126" },
            { scale: 1, duration: 0.5, ease: "back.out(1.8)" },
            0.15,
          );

        [
          { id: "sales", x: 151, y: 31, at: 0.4 },
          { id: "expenses", x: -172, y: -88, at: 1.45 },
        ].forEach(({ id, x, y, at }) => {
          const slip = q(`[data-gst-slip='${id}']`);
          loop
            .set(
              slip,
              { x: 0, y: 0, scale: 1, rotation: 0, opacity: 0, transformOrigin: "50% 50%" },
              at,
            )
            .to(slip, { opacity: 1, duration: 0.14 }, at)
            .to(
              slip,
              {
                keyframes: [
                  {
                    x: x * 0.5,
                    y: y - 44,
                    rotation: id === "sales" ? 12 : -12,
                    duration: 0.55,
                    ease: "sine.out",
                  },
                  { x, y, rotation: 0, duration: 0.6, ease: "power2.in" },
                ],
              },
              at,
            )
            .to(slip, { opacity: 0, scale: 0.5, duration: 0.22 }, at + 0.93);
        });

        press("6", 0.65);
        press("5", 0.95);
        display("collected", 1.1);
        press("2", 1.8);
        press("1", 2.1);
        press("−", 2.4);
        display("credits", 2.35);
        press("equals", 3.15);
        display("net", 3.25);
        loop
          .to(print, { y: 0, duration: 1.5, ease: "power2.inOut" }, 3.65)
          .to(check, { drawSVG: "100%", duration: 0.35, ease: "power2.out" }, 5.2)
          .to(print, { y: -9, opacity: 0, duration: 0.4, ease: "sine.in" }, 7.1);
        master.add(loop, 1.15);

        let visible = false;
        const sync = () => {
          if (visible && !document.hidden) master.play();
          else master.pause();
        };
        const observer = new IntersectionObserver(
          ([entry]) => {
            visible = entry.isIntersecting;
            sync();
          },
          { threshold: 0.2 },
        );
        observer.observe(element);
        document.addEventListener("visibilitychange", sync);
        return () => {
          observer.disconnect();
          document.removeEventListener("visibilitychange", sync);
        };
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  return (
    <figure ref={root} className={styles.figure} data-gst-hero>
      {children}
      <figcaption className="sr-only">
        {copy(
          "Illustration: sales and expense records feed an adding machine, which prints a GST/HST working summary for a reporting period. Regular-method sample only: 650 dollars collected less 210 dollars in eligible input tax credits gives 440 dollars net tax, with no other adjustments.",
        )}
      </figcaption>
    </figure>
  );
}
