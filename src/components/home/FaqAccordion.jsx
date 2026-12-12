"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useAnimate, useReducedMotion } from "framer-motion";
import styles from "./Faq.module.css";

const OUT = [0.33, 1, 0.68, 1];
const IN = [0.42, 0, 1, 1];
const IN_OUT = [0.42, 0, 0.58, 1];
const BACK = [0.34, 1.56, 0.64, 1];
const STRONG_BACK = [0.34, 1.85, 0.64, 1];

function elements(item) {
  return {
    question: item.querySelector("[data-faq-question]"),
    row: item.querySelector("[data-faq-answer]"),
    badge: item.querySelector("[data-faq-badge]"),
    text: item.querySelector("[data-faq-text]"),
  };
}

export default function FaqAccordion({ items }) {
  const [scope, animate] = useAnimate();
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const running = useRef(null);
  const generation = useRef(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const breakpoint = window.matchMedia("(min-width: 992px)");
    function reset() {
      generation.current += 1;
      running.current?.stop();
      const openWidth = breakpoint.matches ? "50%" : "75%";
      for (const [index, item] of [...scope.current.children].entries()) {
        const { question, row, badge, text } = elements(item);
        const open = index === activeRef.current;
        row.style.display = open ? "flex" : "none";
        row.setAttribute("aria-hidden", String(!open));
        row.inert = !open;
        animate(
          question,
          { width: open ? openWidth : "100%", borderWidth: open ? 1 : 0 },
          { duration: 0 },
        );
        animate(
          row,
          { height: open ? "auto" : 0, scale: 1, opacity: open ? 1 : 0 },
          { duration: 0 },
        );
        animate(badge, { scale: 1 }, { duration: 0 });
        animate(text, { opacity: 1, y: 0 }, { duration: 0 });
      }
    }
    reset();
    breakpoint.addEventListener("change", reset);
    return () => {
      generation.current += 1;
      running.current?.stop();
      breakpoint.removeEventListener("change", reset);
    };
  }, [animate, reduceMotion, scope]);

  async function open(index) {
    if (index === activeRef.current) return;
    const version = ++generation.current;
    running.current?.stop();
    const previous = activeRef.current;
    const allItems = [...scope.current.children];
    const old = elements(allItems[previous]);
    const next = elements(allItems[index]);
    const width = window.matchMedia("(min-width: 992px)").matches ? "50%" : "75%";

    // Finish any older closing item immediately, so fast clicks cannot leave
    // extra replies visible or let a stale completion hide the current answer.
    for (const [itemIndex, item] of allItems.entries()) {
      if (itemIndex === previous || itemIndex === index) continue;
      const closed = elements(item);
      closed.row.style.display = "none";
      closed.row.setAttribute("aria-hidden", "true");
      closed.row.inert = true;
      animate(closed.question, { width: "100%", borderWidth: 0 }, { duration: 0 });
    }

    activeRef.current = index;
    setActive(index);
    old.row.setAttribute("aria-hidden", "true");
    old.row.inert = true;
    const wasHidden = next.row.style.display === "none";
    next.row.style.display = "flex";
    next.row.removeAttribute("aria-hidden");
    next.row.inert = false;

    if (wasHidden) {
      // Seed synchronously and use explicit starting keyframes below. A
      // zero-duration animation could commit after the timeline reads its
      // start value and leave a reopened reply's text transparent.
      next.row.style.height = "0px";
      next.row.style.opacity = "0";
      next.row.style.transform = reduceMotion ? "none" : "scale(0)";
      next.badge.style.transform = reduceMotion ? "none" : "scale(0)";
      next.text.style.opacity = "0";
      next.text.style.transform = reduceMotion ? "none" : "translateY(20px)";
    }
    const from = (start, end) => (wasHidden ? [start, end] : end);

    const sequence = reduceMotion
      ? [
          [old.row, { opacity: 0 }, { at: 0, duration: 0.12 }],
          [old.row, { height: 0, scale: 1 }, { at: 0.12, duration: 0 }],
          [old.question, { width: "100%", borderWidth: 0 }, { at: 0, duration: 0 }],
          [next.question, { width, borderWidth: 1 }, { at: 0, duration: 0 }],
          [next.row, { height: "auto", scale: 1 }, { at: 0.12, duration: 0 }],
          [next.row, { opacity: from(0, 1) }, { at: 0.12, duration: 0.12 }],
          [next.badge, { scale: 1 }, { at: 0, duration: 0 }],
          [next.text, { opacity: from(0, 1), y: 0 }, { at: 0.12, duration: 0.12 }],
        ]
      : [
          [old.text, { opacity: 0, y: 15 }, { at: 0, duration: 0.22, ease: IN }],
          [old.badge, { scale: 0 }, { at: 0.12, duration: 0.25, ease: IN }],
          [old.row, { scale: 0, height: 0, opacity: 0 }, { at: 0.15, duration: 0.4, ease: IN_OUT }],
          [
            old.question,
            { width: "100%", borderWidth: 0 },
            { at: 0.18, duration: 0.45, ease: OUT },
          ],
          [next.question, { width, borderWidth: 1 }, { at: 0, duration: 0.45, ease: OUT }],
          [
            next.row,
            { height: from(0, "auto"), scale: from(0, 1), opacity: from(0, 1) },
            { at: 0.05, duration: 0.5, ease: BACK },
          ],
          [next.badge, { scale: from(0, 1) }, { at: 0.15, duration: 0.45, ease: STRONG_BACK }],
          [
            next.text,
            { opacity: from(0, 1), y: from(20, 0) },
            { at: 0.35, duration: 0.4, ease: OUT },
          ],
        ];
    running.current = animate(sequence);
    await running.current;
    if (generation.current === version) {
      old.row.style.display = "none";
      running.current = null;
    }
  }

  return (
    <div ref={scope} data-faq-list className={styles.list}>
      {items.map((item, index) => (
        <div key={item.id} data-faq-item className={styles.item}>
          <h3 className={styles.questionHeading}>
            <button
              type="button"
              id={`faq-question-${item.id}`}
              data-faq-question
              className={styles.question}
              aria-expanded={index === active}
              aria-controls={`faq-answer-${item.id}`}
              style={{
                width: index === 0 ? "var(--open-question-width)" : "100%",
                borderWidth: index === 0 ? 1 : 0,
              }}
              onClick={() => void open(index)}
            >
              {item.question}
            </button>
          </h3>
          <div
            id={`faq-answer-${item.id}`}
            data-faq-answer
            className={styles.answerRow}
            role="region"
            aria-labelledby={`faq-question-${item.id}`}
            style={index === 0 ? undefined : { display: "none", height: 0 }}
          >
            <div className={styles.answerBubble}>
              <p data-faq-text>{item.answer}</p>
            </div>
            <span data-faq-badge className={styles.badge} aria-hidden="true">
              <Image src="/brand/wadotax-logo-footer.svg" width={36} height={34} alt="" />
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
