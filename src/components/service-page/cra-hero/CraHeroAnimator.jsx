"use client";
import { useCopy } from "@/i18n/copy";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import useLoaderDone from "@/hooks/use-loader-done";
import styles from "./CraHero.module.css";

gsap.registerPlugin(useGSAP, DrawSVGPlugin);

export default function CraHeroAnimator({ children }) {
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

        master.from(q("[data-board]"), { y: 24, opacity: 0, duration: 0.65 });
        const fills = q("[data-fill]");
        q("[data-check]").forEach((check, index) => {
          const at = 0.48 + index * 0.54;
          master
            .from(fills[index], { opacity: 0, duration: 0.26 }, at)
            .from(check, { drawSVG: "0%", duration: 0.36, ease: "power2.inOut" }, at + 0.06);
        });
        master
          .from(q("[data-signature]"), { drawSVG: "0%", duration: 0.62, ease: "sine.inOut" }, 1.98)
          .from(
            q("[data-shield]"),
            {
              scale: 0.74,
              y: 18,
              opacity: 0,
              transformOrigin: "50% 50%",
              duration: 0.6,
              ease: "back.out(1.6)",
            },
            2.35,
          )
          .from(q("[data-confirm]"), { drawSVG: "0%", duration: 0.38, ease: "power2.inOut" }, 2.73)
          .from(q("[data-ray]"), { drawSVG: "0%", opacity: 0, stagger: 0.07, duration: 0.32 }, 3);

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
    <figure ref={root} className={styles.figure} data-cra-hero>
      {children}
      <figcaption className="sr-only">
        {copy("CRA support checklist. Review the notice, gather records and prepare a reply.")}
      </figcaption>
    </figure>
  );
}
