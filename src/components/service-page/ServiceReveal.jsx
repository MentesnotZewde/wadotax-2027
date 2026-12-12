"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import useLoaderDone from "@/hooks/use-loader-done";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * The page's <main>. After the intro loader, [data-reveal] blocks rise into
 * place as they scroll into view (once). Server markup is complete, so no-JS
 * and reduced-motion visitors simply see everything.
 */
export default function ServiceReveal({ children, className, ...rest }) {
  const root = useRef(null);
  const ready = useLoaderDone();

  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray("[data-reveal]", root.current);
        gsap.set(items, { autoAlpha: 0, y: 28 });
        ScrollTrigger.batch(items, {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
              stagger: 0.08,
              overwrite: true,
            }),
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [ready] },
  );

  return (
    <main ref={root} className={className} {...rest}>
      {children}
    </main>
  );
}
