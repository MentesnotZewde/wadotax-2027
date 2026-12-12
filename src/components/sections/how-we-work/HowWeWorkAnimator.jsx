"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { LOADER_DONE_EVENT } from "@/components/site-loader/constants";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function pathPosition(samples, x, y) {
  let nearest = samples[0],
    distance = Infinity;
  for (const sample of samples) {
    const next = (sample.x - x) ** 2 + (sample.y - y) ** 2;
    if (next < distance) {
      distance = next;
      nearest = sample;
    }
  }
  return nearest.t;
}
function reveal(tl, item, at, duration) {
  tl.fromTo(
    item.querySelector("[data-hww-sticker]"),
    { scale: 0 },
    { scale: 1, duration, ease: "back.out(2.5)" },
    at,
  ).fromTo(
    item.querySelector("[data-hww-pill]"),
    { scale: 0, opacity: 0 },
    { scale: 1, opacity: 1, duration, ease: "back.out(1.8)" },
    at + duration * 0.3,
  );
}
export default function HowWeWorkAnimator({ className, children }) {
  const root = useRef(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      for (const [layout, size] of [
        ["desktop", "(min-width: 768px)"],
        ["mobile", "(max-width: 767px)"],
      ]) {
        mm.add(`(prefers-reduced-motion: no-preference) and ${size}`, () => {
          const box = root.current.querySelector(`[data-layout="${layout}"]`),
            path = box.querySelector("[data-hww-path]");
          const length = path.getTotalLength();
          const tl = gsap.timeline({
            scrollTrigger: { trigger: box, start: "top 75%", end: "clamp(bottom 70%)", scrub: 0.8 },
          });
          tl.fromTo(
            path,
            { attr: { "stroke-dasharray": length, "stroke-dashoffset": length } },
            { attr: { "stroke-dashoffset": 0 }, duration: 1, ease: "none" },
            0,
          );
          if (layout === "desktop") {
            const samples = Array.from({ length: 1200 }, (_, i) => {
              const p = path.getPointAtLength((length * i) / 1199);
              return { x: p.x, y: p.y, t: i / 1199 };
            });
            box
              .querySelectorAll("[data-hww-item]")
              .forEach((item) =>
                reveal(
                  tl,
                  item,
                  Math.max(0, pathPosition(samples, +item.dataset.x, +item.dataset.y) - 0.015),
                  0.045,
                ),
              );
          } else {
            box.querySelectorAll("[data-hww-item]").forEach((item) => {
              const step = gsap.timeline({
                scrollTrigger: {
                  trigger: item,
                  start: "top 78%",
                  toggleActions: "play none none reverse",
                },
              });
              reveal(step, item, 0, 0.45);
            });
          }
        });
      }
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
