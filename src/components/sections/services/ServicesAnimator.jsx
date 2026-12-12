"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { LOADER_DONE_EVENT } from "@/components/site-loader/constants";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Scroll reveals for the services section. Content stays complete without JS or with reduced motion. */
export default function ServicesAnimator({ className, children }) {
  const root = useRef(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);

        // Heading, intro and closing line rise in; the lead highlighter draws after.
        const head = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
        head
          .from(q("header [data-services-reveal]"), {
            y: 36,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.1,
          })
          .from(
            q("header [data-services-mark]"),
            { scaleX: 0, duration: 0.6, ease: "power2.inOut" },
            "-=0.35",
          );

        // Cards enter in rows: card, icon pop, then the title highlighter draws.
        const cards = q("[data-services-card]");
        gsap.set(cards, { y: 40, opacity: 0 });
        gsap.set(q("[data-services-card] [data-services-icon]"), {
          scale: 0.4,
          rotation: -12,
        });
        gsap.set(q("[data-services-card] [data-services-mark]"), { scaleX: 0 });
        const show = (batch) =>
          batch.forEach((card, i) => {
            gsap
              .timeline({ delay: i * 0.12 })
              .to(card, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" })
              .to(
                card.querySelector("[data-services-icon]"),
                { scale: 1, rotation: 0, duration: 0.6, ease: "back.out(2.2)" },
                0.1,
              )
              .to(
                card.querySelector("[data-services-mark]"),
                { scaleX: 1, duration: 0.5, ease: "power2.inOut" },
                0.35,
              );
          });
        const hide = (batch) => {
          gsap.to(batch, { y: 40, opacity: 0, duration: 0.4, overwrite: true });
          gsap.set(
            batch.map((card) => card.querySelector("[data-services-icon]")),
            { scale: 0.4, rotation: -12, delay: 0.4 },
          );
          gsap.set(
            batch.map((card) => card.querySelector("[data-services-mark]")),
            { scaleX: 0, delay: 0.4 },
          );
        };
        ScrollTrigger.batch(cards, { start: "top 85%", onEnter: show, onLeaveBack: hide });

        // Callout drops in and settles at its tilt; the closing link follows.
        gsap
          .timeline({
            scrollTrigger: {
              trigger: q("[data-services-callout]")[0],
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          })
          .from(q("[data-services-callout]"), {
            y: 60,
            rotation: "-=5",
            scale: 0.92,
            opacity: 0,
            duration: 0.9,
            ease: "back.out(1.6)",
          })
          .from(
            q(":scope > [data-services-reveal]"),
            { y: 20, opacity: 0, duration: 0.6, ease: "power3.out" },
            "-=0.4",
          );
      });

      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener(LOADER_DONE_EVENT, refresh);
      return () => {
        window.removeEventListener(LOADER_DONE_EVENT, refresh);
        mm.revert();
      };
    },
    { scope: root },
  );
  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
