"use client";
import { useCopy } from "@/i18n/copy";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { LOADER_DONE_EVENT } from "@/components/site-loader/constants";
import { createFooterPhysics } from "./physics";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function FooterAnimator({ className, children }) {
  const copy = useCopy();

  const root = useRef(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 768px)" },
        (context) => {
          if (!context.conditions.motion) return;
          const el = root.current;
          gsap.fromTo(
            "[data-footer-details]",
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el.querySelector("[data-footer-details]"),
                start: "top 92%",
                once: true,
              },
            },
          );
          const stage = el.querySelector("[data-footer-bubbles]");
          const allBubbles = [...stage.querySelectorAll("[data-footer-bubble]")];
          const desktop = context.conditions.desktop;
          const button = el.querySelector("[data-footer-pause]"),
            label = button.querySelector("[data-footer-pause-label]");
          let active = false,
            paused = false,
            engine;
          el.setAttribute("data-footer-motion", "");
          const updateLabel = () => {
            label.textContent = engine?.settled
              ? copy("Replay animation")
              : paused
                ? copy("Resume animation")
                : copy("Pause animation");
            button.setAttribute("aria-pressed", String(paused));
          };
          const sync = () =>
            engine?.pause(
              paused ||
                !active ||
                (stage.contains(document.activeElement) &&
                  document.activeElement.matches(":focus-visible")) ||
                document.hidden,
            );
          const build = () => {
            engine?.destroy();
            engine = createFooterPhysics({
              gsap,
              stage,
              bubbles: allBubbles.slice(0, desktop && stage.clientWidth >= 1024 ? 8 : 6),
              desktop,
              onSettle: updateLabel,
            });
            if (active) engine.start();
            sync();
            updateLabel();
          };
          build();
          ScrollTrigger.create({
            trigger: stage,
            start: "top 78%",
            end: "bottom top",
            onToggle: (self) => {
              active = self.isActive;
              if (active) engine.start();
              sync();
            },
            onRefresh: (self) => {
              active = self.isActive;
              if (active) engine.start();
              sync();
            },
          });
          const toggle = () => {
            if (engine.settled) {
              paused = false;
              engine.replay();
            } else paused = !paused;
            updateLabel();
            sync();
          };
          const focus = (e) => {
            if (e.target.matches(":focus-visible"))
              engine.focus(e.target.closest("[data-footer-bubble]"));
            sync();
          };
          const blur = (e) => {
            if (!stage.contains(e.relatedTarget))
              engine.pause(paused || !active || document.hidden);
          };
          button.addEventListener("click", toggle);
          stage.addEventListener("focusin", focus);
          stage.addEventListener("focusout", blur);
          document.addEventListener("visibilitychange", sync);
          // Rebuild geometry when the footer changes width, including within a breakpoint.
          let measured = stage.clientWidth;
          const resize = new ResizeObserver(() => {
            if (Math.abs(stage.clientWidth - measured) > 1) {
              measured = stage.clientWidth;
              build();
            }
          });
          resize.observe(stage);
          return () => {
            resize.disconnect();
            engine.destroy();
            button.removeEventListener("click", toggle);
            stage.removeEventListener("focusin", focus);
            stage.removeEventListener("focusout", blur);
            document.removeEventListener("visibilitychange", sync);
            el.removeAttribute("data-footer-motion");
            button.setAttribute("aria-pressed", "false");
            label.textContent = copy("Pause animation");
          };
        },
      );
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
