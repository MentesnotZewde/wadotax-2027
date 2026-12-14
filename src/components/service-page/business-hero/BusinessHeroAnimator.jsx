"use client";
import { useCopy } from "@/i18n/copy";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import useLoaderDone from "@/hooks/use-loader-done";
import styles from "./BusinessHero.module.css";

gsap.registerPlugin(useGSAP, DrawSVGPlugin);

/** One entrance, followed by a calm, automatic paper-and-checkmark loop. */
export default function BusinessHeroAnimator({ children }) {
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
        const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });

        tl.from(find("[data-folder]"), { y: 22, opacity: 0, duration: 0.7 }, 0)
          .from(
            find("[data-invoice]"),
            { x: -20, y: 16, rotation: -24, opacity: 0, duration: 0.7 },
            0.2,
          )
          .from(
            find("[data-receipts]"),
            { x: 22, y: -16, rotation: 22, opacity: 0, duration: 0.7 },
            0.35,
          )
          .from(
            find("[data-calculator]"),
            { y: 22, rotation: -16, opacity: 0, duration: 0.65 },
            0.5,
          )
          .from(find("[data-spark]"), { opacity: 0, duration: 0.4 }, 0.65);

        // Only the supporting papers and ink repeat; the folder stays visible.
        const loop = gsap.timeline({
          repeat: -1,
          repeatDelay: 1.8,
          defaults: { ease: "power3.out" },
        });
        const routes = find("[data-route]");
        const checks = find("[data-check]");
        const sealCheck = find("[data-seal] path");
        loop
          .set([...routes, ...checks, ...sealCheck], { drawSVG: "0%" }, 0)
          .to(routes, { drawSVG: "100%", duration: 1.4, stagger: 0.25, ease: "power2.inOut" }, 0.1)
          .to(
            find("[data-invoice]"),
            { y: -4, rotation: -10, duration: 1.5, ease: "sine.inOut" },
            0,
          )
          .to(
            find("[data-invoice]"),
            { y: 0, rotation: -12, duration: 1.5, ease: "sine.inOut" },
            1.5,
          )
          .to(
            find("[data-receipts]"),
            { y: -3, rotation: 14, duration: 1.5, ease: "sine.inOut" },
            0.2,
          )
          .to(
            find("[data-receipts]"),
            { y: 0, rotation: 12, duration: 1.5, ease: "sine.inOut" },
            1.7,
          );

        const left = find('[data-slip="invoice"]');
        const right = find('[data-slip="receipt"]');
        const travel = (target, xPercent, yPercent, at) => {
          loop
            .set(target, { xPercent: 0, yPercent: 0, scale: 1, rotation: -10, opacity: 0 }, at)
            .to(target, { opacity: 1, duration: 0.12 }, at)
            .to(
              target,
              {
                keyframes: {
                  "0%": { xPercent: 0, yPercent: 0, rotation: -10 },
                  "42%": { xPercent: xPercent * 0.5, yPercent: -40, rotation: 4 },
                  "100%": { xPercent, yPercent, rotation: xPercent > 0 ? 15 : -15 },
                },
                duration: 1.05,
                ease: "none",
              },
              at,
            )
            .to(target, { opacity: 0, scale: 0.6, duration: 0.18 }, at + 0.87);
        };
        // Percent transforms keep the paper flights in place through a resize.
        travel(left, 310, 280, 0.5);
        travel(right, -230, 310, 0.9);
        loop
          .to(checks, { drawSVG: "100%", duration: 0.35, stagger: 0.22 }, 1.9)
          .to(sealCheck, { drawSVG: "100%", duration: 0.35 }, 2.7)
          .fromTo(
            find("[data-seal]"),
            { scale: 0.92, svgOrigin: "266 288" },
            { scale: 1, duration: 0.5, ease: "back.out(1.4)" },
            2.7,
          );
        tl.add(loop, 1.15);

        let visible = false;
        const update = () => {
          if (visible && !document.hidden) tl.play();
          else tl.pause();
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
    <figure ref={root} className={styles.figure} data-business-art>
      {children}
      <figcaption className="sr-only">
        {copy(
          "Illustration: invoices and receipts come together in a business tax folder beside a calculator.",
        )}
      </figcaption>
    </figure>
  );
}
