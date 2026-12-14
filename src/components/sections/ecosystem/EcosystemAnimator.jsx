"use client";
import { useCopy } from "@/i18n/copy";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useGSAP } from "@gsap/react";
import { CAPTIONS } from "./data";
import { buildStory, resetStory } from "./timeline";
import styles from "./WadoTaxEcosystem.module.css";

gsap.registerPlugin(useGSAP, DrawSVGPlugin);

/**
 * Runs the ecosystem story around the server-rendered diagram on every
 * screen size. It loops continuously; to save battery it only idles while
 * the section is off screen or the tab is hidden. Reduced motion keeps the
 * complete static diagram.
 */
export default function EcosystemAnimator({ children }) {
  const copy = useCopy();

  const root = useRef(null);
  const story = useRef(null);
  const active = useRef(false);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [built, setBuilt] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: "(prefers-reduced-motion: no-preference) and (min-width: 1024px)",
          compact: "(prefers-reduced-motion: no-preference) and (max-width: 1023.98px)",
        },
        (ctx) => {
          const el = root.current;
          const tl = buildStory(el, gsap, {
            CAPTIONS: copy(CAPTIONS),
            layout: ctx.conditions.desktop ? "d" : "m",
          });
          story.current = tl;
          setBuilt((n) => n + 1);
          if (active.current) tl.play();
          return () => {
            story.current = null;
            resetStory(el, gsap, tl, copy(CAPTIONS));
          };
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(root.current);
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    active.current = visible && pageVisible;
    const tl = story.current;
    if (!tl) return;
    if (active.current) tl.play();
    else tl.pause();
  }, [visible, pageVisible, built]);

  return (
    <div ref={root} className={styles.stage} data-running={(visible && pageVisible) || undefined}>
      {children}
      <p className={styles.caption} data-caption aria-hidden="true">
        {copy(CAPTIONS).rest}
      </p>
    </div>
  );
}
