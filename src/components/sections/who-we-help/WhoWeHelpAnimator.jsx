"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { LOADER_DONE_EVENT } from "@/components/site-loader/constants";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const EASE = "expo.out";

/**
 * Reveals after the inspiration's pattern: title words slide up out of clips,
 * copy rises from a top-down clip, media and cards rise and settle. Plus a light
 * idle loop for the doodle. Content stays complete without JS or with reduced motion.
 */
export default function WhoWeHelpAnimator({ className, children }) {
  const root = useRef(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);
        const onEnter = (trigger, start = "top 88%") => ({ trigger, start, once: true });

        const words = (title) =>
          gsap.fromTo(
            title.querySelectorAll("[data-who-word]"),
            { yPercent: 115, rotation: 4, opacity: 0 },
            {
              yPercent: 0,
              rotation: 0,
              opacity: 1,
              duration: 0.86,
              ease: EASE,
              stagger: 0.042,
            },
          );
        const copy = (targets) =>
          gsap.fromTo(
            targets,
            { y: 30, opacity: 0, clipPath: "inset(0% 0% 100% 0%)" },
            {
              y: 0,
              opacity: 1,
              clipPath: "inset(-6% -2% -14% -2%)",
              duration: 0.9,
              ease: EASE,
              stagger: 0.08,
              clearProps: "clipPath",
            },
          );

        // Header: eyebrow, title words, marker sweep, intro, illustration.
        const heading = q("h2[data-who-title]")[0];
        const doodle = q("[data-doodle]")[0];
        const headerReveal = gsap
          .timeline({ scrollTrigger: onEnter(root.current, "top 82%") })
          .add(copy(q("header [data-who-copy]").slice(0, 1)))
          .add(words(heading), 0.05)
          .fromTo(
            q("[data-who-mark]"),
            { backgroundSize: "0% 100%" },
            { backgroundSize: "100% 100%", duration: 0.7, ease: "power2.inOut" },
            0.35,
          )
          .add(copy(q("header [data-who-copy]").slice(1)), 0.3)
          .fromTo(
            q("[data-who-media]"),
            { y: 40, scale: 0.97, opacity: 0 },
            { y: 0, scale: 1, opacity: 1, duration: 0.9, ease: EASE },
            0.2,
          );
        if (doodle) {
          headerReveal
            .from(
              q("[data-doodle-person]"),
              {
                y: 30,
                scale: 0.88,
                transformOrigin: "50% 100%",
                duration: 0.7,
                ease: "back.out(1.8)",
                stagger: 0.1,
              },
              0.35,
            )
            .from(
              q("[data-doodle-sparkle]"),
              {
                scale: 0,
                rotation: -90,
                transformOrigin: "50% 50%",
                duration: 0.6,
                ease: "back.out(2.4)",
              },
              0.8,
            );
        }

        // Cards rise and settle in turn; each title's words follow.
        q("[data-who-card]").forEach((card, i) => {
          gsap
            .timeline({ scrollTrigger: onEnter(card), delay: i * 0.12 })
            .fromTo(
              card,
              { y: 54, scale: 0.94, opacity: 0 },
              { y: 0, scale: 1, opacity: 1, duration: 0.9, ease: EASE },
            )
            .add(words(card.querySelector("[data-who-title]")), 0.15);
        });
        gsap.from(q(":scope > [data-who-copy]"), {
          y: 30,
          opacity: 0,
          duration: 0.9,
          ease: EASE,
          scrollTrigger: onEnter(q(":scope > [data-who-copy]")[0], "top 95%"),
        });

        // Idle doodle: sparkle twinkles, the team bobs, steam drifts. On screen only.
        if (!doodle) return;
        const idle = gsap.timeline({ paused: true });
        idle.to(
          q("[data-doodle-sparkle]"),
          {
            scale: 1.22,
            rotation: 18,
            transformOrigin: "50% 50%",
            duration: 1.2,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          },
          0,
        );
        q("[data-doodle-person]").forEach((person, i) =>
          idle.to(
            person,
            {
              y: -3,
              rotation: i % 2 ? 1.5 : -1.5,
              transformOrigin: "50% 100%",
              duration: 1.4 + i * 0.25,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            },
            i * 0.3,
          ),
        );
        idle.fromTo(
          q("[data-doodle-steam]"),
          { opacity: 0.2, y: 2 },
          {
            opacity: 1,
            y: -3,
            duration: 1.2,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            stagger: 0.4,
          },
          0,
        );
        let visible = false;
        const sync = () => (visible && !document.hidden ? idle.play() : idle.pause());
        if (doodle) {
          ScrollTrigger.create({
            trigger: doodle,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => {
              visible = self.isActive;
              sync();
            },
          });
        }
        document.addEventListener("visibilitychange", sync);
        return () => document.removeEventListener("visibilitychange", sync);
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
