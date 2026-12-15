"use client";
import { useCopy } from "@/i18n/copy";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Check } from "lucide-react";
import { IMAGE_BLURS } from "@/data/image-blurs";
import { FIT_ICONS } from "./icons";
import styles from "./FitScroll.module.css";
import { Decor } from "@/components/seasonal/Seasonal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const pad = (n) => String(n).padStart(2, "0");
const MOTION = "(prefers-reduced-motion: no-preference)";

/**
 * "Is it right for you" as a torn-photo story. The server markup is a set of
 * plain cards (the no-JS and reduced-motion view: a swipe row on phones, a
 * grid elsewhere). With motion, on every screen size, JS marks the root as
 * enhanced: the heading and story pin while the page scrolls past them, and
 * each scroll step brings in the next person's torn photo and description.
 * Desktop adds a clickable list of names; tablets drop the list; phones put a
 * smaller photo beside the title with the description below.
 */
export default function FitScroll({ cards, children }) {
  const copy = useCopy();

  const root = useRef(null);
  const track = useRef(null);
  const trigger = useRef(null);
  const spacer = useRef(null);
  const pin = useRef(null);
  const pinTop = useRef(0);
  const [enhanced, setEnhanced] = useState(false);
  const [active, setActive] = useState(0);
  const count = cards.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        setEnhanced(true);
        return () => {
          setEnhanced(false);
          setActive(0);
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  // Runs after the enhanced layout is committed: measuring the plain cards
  // instead would pin the story far too high.
  useGSAP(
    () => {
      if (!enhanced) return;
      let measured = 0;
      // Pin in the middle of the space below any sticky header, so tall
      // screens have no empty area under the story. Phones pin just below
      // the header. If the block is taller than the space left, pin it by
      // its bottom edge instead.
      const measure = () => {
        const header = document.querySelector("[data-site-header]");
        const position = header ? getComputedStyle(header).position : "";
        const offset = position === "sticky" || position === "fixed" ? header.offsetHeight : 0;
        measured = pin.current.offsetHeight;
        const free = innerHeight - offset - measured;
        const centre = free > 0 && matchMedia("(min-width: 768px)").matches;
        // Count the block's own top padding as part of the space above it.
        const padding = parseFloat(getComputedStyle(pin.current).paddingTop);
        const shift = centre ? Math.max(0, (free - padding) / 2) : Math.min(0, free);
        pinTop.current = Math.round(offset + shift);
        root.current.style.setProperty("--pin-top", `${pinTop.current}px`);
      };
      measure();
      ScrollTrigger.addEventListener("refreshInit", measure);
      trigger.current = ScrollTrigger.create({
        trigger: track.current,
        // The block sticks for exactly the spacer's height.
        start: () => `top ${pinTop.current}px`,
        end: () => `+=${spacer.current?.offsetHeight ?? 0}`,
        invalidateOnRefresh: true,
        onUpdate: (self) => setActive(Math.min(count - 1, Math.floor(self.progress * count))),
      });
      ScrollTrigger.refresh();
      // Late height changes, such as the web font arriving.
      const observer = new ResizeObserver(() => {
        if (pin.current && pin.current.offsetHeight !== measured) ScrollTrigger.refresh();
      });
      observer.observe(pin.current);
      return () => {
        observer.disconnect();
        ScrollTrigger.removeEventListener("refreshInit", measure);
        trigger.current?.kill();
        trigger.current = null;
      };
    },
    { scope: root, dependencies: [enhanced, count], revertOnUpdate: true },
  );

  const jump = (i) => {
    const st = trigger.current;
    if (!st) return setActive(i);
    // Aim for the middle of the item's scroll step.
    const y = st.start + ((i + 0.5) / count) * (st.end - st.start);
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <div
      ref={root}
      className={styles.root}
      data-enhanced={enhanced ? "" : undefined}
      style={{ "--count": count }}
    >
      <div ref={track} className={styles.track}>
        <div ref={pin} className={styles.pin}>
          {/* The section heading pins with the story and leaves with it. */}
          {children}
          <Decor slot="service.fit" />
          <div className={styles.stage}>
            {enhanced ? (
              <ol className={styles.list} aria-label={copy("Who this service is for")}>
                {cards.map((card, i) => (
                  <li key={card.title}>
                    <button
                      type="button"
                      className={styles.listItem}
                      aria-current={i === active ? "step" : undefined}
                      onClick={() => jump(i)}
                    >
                      <span className={styles.listNum} aria-hidden="true">
                        {pad(i + 1)}
                      </span>
                      <span>{card.title}</span>
                    </button>
                  </li>
                ))}
              </ol>
            ) : null}

            <div className={styles.items}>
              {cards.map((card, i) => {
                const Icon = FIT_ICONS[card.icon];
                const state = !enhanced
                  ? undefined
                  : i === active
                    ? "on"
                    : i < active
                      ? "past"
                      : "next";
                return (
                  <article
                    key={card.title}
                    className={styles.item}
                    data-state={state}
                    data-tone={i % 3}
                    aria-hidden={enhanced && i !== active ? true : undefined}
                  >
                    <div className={styles.visual}>
                      <span className={styles.paper} aria-hidden="true" />
                      <figure className={styles.photo}>
                        <span className={styles.photoInner}>
                          {card.image ? (
                            <Image
                              src={card.image}
                              alt={card.imageAlt ?? ""}
                              fill
                              placeholder={IMAGE_BLURS[card.image] ? "blur" : "empty"}
                              blurDataURL={IMAGE_BLURS[card.image]}
                              sizes="(min-width: 1400px) and (min-height: 880px) 368px, (min-width: 1024px) 300px, (min-width: 768px) 280px, 86vw"
                            />
                          ) : (
                            <span className={styles.placeholder} aria-hidden="true">
                              {Icon ? <Icon strokeWidth={1.25} /> : null}
                            </span>
                          )}
                        </span>
                      </figure>
                      <p className={styles.caption}>{card.text}</p>
                    </div>

                    <div className={styles.copy}>
                      <div className={styles.copyHead}>
                        <p className={styles.step} aria-hidden="true">
                          {pad(i + 1)} / {pad(count)}
                        </p>
                        <h3 className={styles.title}>{card.title}</h3>
                        <p className={styles.textInline}>{card.text}</p>
                      </div>
                      <div className={styles.copyBody}>
                        {card.body ? <p className={styles.body}>{card.body}</p> : null}
                        {card.points?.length ? (
                          <ul className={styles.points}>
                            {card.points.map((point) => (
                              <li key={point}>
                                <span className={styles.tick} aria-hidden="true">
                                  <Check strokeWidth={3} />
                                </span>
                                {point}
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {enhanced ? <Decor slot="service.fitStage" /> : null}
            {enhanced ? (
              <div className={styles.dashes} aria-hidden="true">
                {cards.map((card, i) => (
                  <span key={card.title} data-on={i === active ? "" : undefined} />
                ))}
              </div>
            ) : null}
          </div>
        </div>
        {/* Scroll distance for the pinned steps; the next section follows
            straight after the last one. */}
        {enhanced ? <div ref={spacer} className={styles.spacer} aria-hidden="true" /> : null}
      </div>
    </div>
  );
}
