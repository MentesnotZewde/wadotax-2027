"use client";
import { useCopy } from "@/i18n/copy";

import { useRef } from "react";
import { CalendarDays, Users, Languages, MonitorSmartphone } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import styles from "./about.module.css";

gsap.registerPlugin(useGSAP);

const milestones = [
  [CalendarDays, 2023, "", "Founded"],
  [Users, 500, "+", "Clients by 2025"],
  [Languages, 5, "", "Languages"],
  [MonitorSmartphone, 2, "", "Ways to file · Online or in person"],
];

export default function Milestones() {
  const copy = useCopy();

  const root = useRef(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const numbers = root.current.querySelectorAll("[data-count]");
        const animation = gsap.from(numbers, {
          paused: true,
          textContent: 0,
          snap: { textContent: 1 },
          duration: 1.35,
          stagger: 0.12,
          ease: "power2.out",
        });
        const observer = new IntersectionObserver(([entry]) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          animation.play();
        });
        observer.observe(root.current);
        return () => observer.disconnect();
      });
      return () => media.revert();
    },
    { scope: root },
  );
  return (
    <ul ref={root} className={styles.stats} aria-label={copy("WadoTax milestones")}>
      {milestones.map(([Icon, value, suffix, label]) => (
        <li key={label}>
          <strong aria-hidden="true">
            <Icon strokeWidth={1.75} />
            <span>
              <span data-count="">{value}</span>
              {suffix}
            </span>
          </strong>
          <span className="sr-only">
            {value}
            {suffix}{" "}
          </span>
          {copy(label)}
        </li>
      ))}
    </ul>
  );
}
