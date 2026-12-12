"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import useLoaderDone from "@/hooks/use-loader-done";

gsap.registerPlugin(useGSAP);

export default function HeroAnimator({ className, children }) {
  const root = useRef(null);
  const ready = useLoaderDone();
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set("[data-hero-line]", { yPercent: 110 });
        gsap.set("[data-hero-tag]", { scale: 0 });
        gsap.set("[data-hero-actions], [data-hero-copy]", {
          opacity: 0,
          y: 12,
        });
        if (!ready) return;
        const entrance = gsap.timeline();
        entrance
          .to(
            "[data-hero-line]",
            { yPercent: 0, duration: 1, stagger: 0.12, ease: "power4.out" },
            0,
          )
          .to(
            "[data-hero-tag]",
            { scale: 1, duration: 0.6, stagger: 0.13, ease: "back.out(2.3)" },
            0.5,
          )
          .to(
            "[data-hero-actions], [data-hero-copy]",
            { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power2.out" },
            0.45,
          );
      });
      return () => {
        mm.revert();
      };
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );
  return (
    <div ref={root} data-hero className={className}>
      {children}
    </div>
  );
}
