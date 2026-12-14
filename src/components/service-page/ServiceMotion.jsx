"use client";
import { useCopy } from "@/i18n/copy";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useGSAP } from "@gsap/react";
import useLoaderDone from "@/hooks/use-loader-done";
import { ARTS, ART_LABELS } from "./motions/Arts";
import { MOTION_BUILDERS } from "./motions/timelines";
import s from "./motions/Motion.module.css";

gsap.registerPlugin(useGSAP, DrawSVGPlugin);

/**
 * A framed, looping motion graphic for one service page. It plays only while
 * on screen in a visible tab (after the intro loader); reduced motion and
 * no-JS show the complete final illustration.
 */
export default function ServiceMotion({ id, title }) {
  const copy = useCopy();
  const root = useRef(null);
  const svg = useRef(null);
  const tl = useRef(null);
  const ready = useLoaderDone();
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [built, setBuilt] = useState(0);
  const Art = ARTS[id];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        tl.current = MOTION_BUILDERS[id](svg.current, gsap);
        setBuilt((n) => n + 1);
        return () => {
          tl.current?.kill();
          tl.current = null;
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.25,
    });
    observer.observe(root.current);
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    const t = tl.current;
    if (!t) return;
    if (ready && visible && pageVisible) t.play();
    else t.pause();
  }, [ready, visible, pageVisible, built]);

  return (
    <figure ref={root} className={s.frame} data-reveal>
      <div className={s.bar} aria-hidden="true">
        <span className={s.dots}>
          <span />
          <span />
          <span />
        </span>
        <span>{title}</span>
      </div>
      <svg
        ref={svg}
        viewBox="0 0 480 360"
        className={s.svg}
        role="img"
        aria-label={copy(ART_LABELS[id])}
      >
        <Art />
      </svg>
    </figure>
  );
}
