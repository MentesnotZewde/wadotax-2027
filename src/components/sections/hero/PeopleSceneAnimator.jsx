"use client";
import { useCopy } from "@/i18n/copy";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import useLoaderDone from "@/hooks/use-loader-done";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function PeopleSceneAnimator({ className, children }) {
  const copy = useCopy();

  const root = useRef(null);
  const ready = useLoaderDone();
  useGSAP(
    (context, contextSafe) => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          pointer: "(hover: hover) and (pointer: fine)",
        },
        (state) => {
          if (!state.conditions.motion) return;
          const el = root.current;
          const picture = el.querySelector("[data-people-reveal]");
          const reveals = [...el.querySelectorAll("[data-people-symbol-reveal]")];
          gsap.set([picture, ...reveals], { opacity: 0 });
          if (!ready) return;

          const entrance = gsap.timeline({ paused: true });
          entrance
            .fromTo(
              picture,
              { y: 18, scale: 0.97, opacity: 0 },
              { y: 0, scale: 1, opacity: 1, duration: 1.05, ease: "power3.out" },
              0,
            )
            .fromTo(
              reveals,
              { scale: 0.65, opacity: 0 },
              { scale: 1, opacity: 1, duration: 0.7, stagger: 0.1, ease: "back.out(1.5)" },
              0.25,
            );
          const float = gsap.to(el.querySelector("[data-people-float]"), {
            y: -4,
            duration: 3.8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            paused: true,
          });
          const orbits = [...el.querySelectorAll("[data-people-symbol-motion]")].map((symbol, i) =>
            gsap.to(symbol, {
              y: i % 2 ? 7 : -8,
              rotation: i % 2 ? -4 : 4,
              duration: 3.2 + i * 0.35,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              paused: true,
            }),
          );
          const parallax = el.querySelector("[data-people-parallax]");
          gsap.set(parallax, { x: 0, y: 0 });
          const button = el.querySelector("[data-people-pause]");
          let active = false,
            paused = false;
          const sync = () => {
            const stop = !active || paused || document.hidden;
            for (const animation of [entrance, float, ...orbits]) animation.paused(stop);
            if (stop) gsap.killTweensOf(parallax);
          };
          ScrollTrigger.create({
            trigger: el,
            start: "top 88%",
            end: "bottom top",
            onToggle: (self) => {
              active = self.isActive;
              sync();
            },
            onRefresh: (self) => {
              active = self.isActive;
              sync();
            },
          });
          const toggle = () => {
            paused = !paused;
            const label = paused ? copy("Resume illustration") : copy("Pause illustration");
            button.setAttribute("aria-pressed", String(paused));
            button.setAttribute("aria-label", label);
            button.title = label;
            el.toggleAttribute("data-people-paused", paused);
            sync();
          };
          const move = contextSafe((event) => {
            if (!active || paused || document.hidden) return;
            const bounds = el.getBoundingClientRect();
            const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 12;
            const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 6;
            gsap.to(parallax, { x, y, duration: 0.7, ease: "power2.out", overwrite: true });
          });
          const leave = contextSafe(() => {
            if (!paused)
              gsap.to(parallax, { x: 0, y: 0, duration: 0.7, ease: "power2.out", overwrite: true });
          });
          if (state.conditions.pointer) {
            el.addEventListener("pointermove", move);
            el.addEventListener("pointerleave", leave);
          }
          el.setAttribute("data-people-motion", "");
          button.addEventListener("click", toggle);
          document.addEventListener("visibilitychange", sync);
          return () => {
            button.removeEventListener("click", toggle);
            document.removeEventListener("visibilitychange", sync);
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
            gsap.killTweensOf(parallax);
            el.removeAttribute("data-people-motion");
            el.removeAttribute("data-people-paused");
            button.setAttribute("aria-pressed", "false");
            button.setAttribute("aria-label", copy("Pause illustration"));
            button.title = copy("Pause illustration");
          };
        },
      );
      return () => mm.revert();
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );
  return (
    <div ref={root} data-people-scene className={className}>
      {children}
    </div>
  );
}
