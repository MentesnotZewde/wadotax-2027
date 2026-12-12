"use client";

import { useEffect, useRef, useState } from "react";
import useLoaderDone from "@/hooks/use-loader-done";

/**
 * A figure whose photo unveils once, when it scrolls into view after the intro.
 * Server markup is the finished state, so no-JS and reduced motion see it as is.
 */
export default function PhotoReveal({ className, children }) {
  const ref = useRef(null);
  const loaded = useLoaderDone();
  const [state, setState] = useState("shown");

  useEffect(() => {
    const figure = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = figure.getBoundingClientRect();
    // Already above the viewport (e.g. a hash link scrolled past it): leave it alone.
    if (rect.bottom < 0) return;
    setState("wait");
  }, []);

  useEffect(() => {
    if (!loaded || state !== "wait") return;
    const figure = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setState("shown");
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(figure);
    return () => observer.disconnect();
  }, [loaded, state]);

  return (
    <figure ref={ref} className={className} data-reveal={state}>
      {children}
    </figure>
  );
}
