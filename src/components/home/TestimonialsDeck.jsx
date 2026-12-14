"use client";
import { useCopy } from "@/i18n/copy";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUp, BadgeCheck } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Stars from "./Stars";
import styles from "./Testimonials.module.css";

gsap.registerPlugin(useGSAP);

// Loose, alternating tilts for the cards behind the front one (Two26-style pile).
const ANGLES = [-7.5, 6.8, -5.5, 8.2, -8.5, 6.2, -7, 7.8];
const angleFor = (i) => ANGLES[i % ANGLES.length];
const SWIPE_PX = 40;

/**
 * Stacked review cards, after two26.studio's testimonials deck:
 *  - next (click/tap the top half, swipe left, ↑ or →): the front card flies up
 *    out of the pile with extra tilt, drops behind it and slides back in at the
 *    bottom while the next card straightens;
 *  - previous (bottom half, swipe right, ↓ or ←): the bottom card drops out
 *    below the pile, comes back on top and slides up straight;
 *  - a round arrow follows the pointer and points up or down for the half.
 * Reduced motion: cards swap instantly and the pointer arrow is off.
 */
export default function TestimonialsDeck({ items }) {
  const copy = useCopy();

  const rootRef = useRef(null);
  const [active, setActive] = useState(0);
  const count = items.length;

  useGSAP(
    (context, contextSafe) => {
      const root = rootRef.current;
      const trigger = root.querySelector("[data-deck-trigger]");
      const cursor = root.querySelector("[data-deck-cursor]");
      const cards = gsap.utils.toArray("[data-review-card]", root);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
      let current = 0;
      let animating = false;
      let swiped = false;
      let start = null;

      const restack = () => {
        cards.forEach((card, i) => {
          const order = (i - current + count) % count;
          card.style.zIndex = String(count - order);
        });
      };
      const restAll = () =>
        gsap.set(cards, { rotation: (i) => (i === current ? 0 : angleFor(i)), yPercent: 0 });

      root.setAttribute("data-deck-enhanced", "");
      gsap.set(cards, { transformOrigin: "50% 50%", force3D: true });
      restack();
      restAll();

      const go = contextSafe((dir) => {
        if (animating || count < 2) return;
        const from = current;
        const to = (current + dir + count) % count;
        setActive(to);

        if (reduce.matches) {
          current = to;
          restack();
          restAll();
          return;
        }
        animating = true;

        if (dir > 0) {
          const outgoing = cards[from];
          gsap.to(cards[to], { rotation: 0, yPercent: 0, duration: 0.35, ease: "power2.out" });
          gsap.to(outgoing, {
            yPercent: -140,
            rotation: angleFor(from) + (from % 2 ? -9 : 9),
            duration: 0.38,
            ease: "power2.inOut",
            onComplete: () => {
              // At the peak: tuck it under the pile, then slide it back down.
              current = to;
              restack();
              gsap.to(outgoing, {
                yPercent: 0,
                rotation: angleFor(from),
                duration: 0.38,
                ease: "power2.out",
                onComplete: () => {
                  animating = false;
                },
              });
            },
          });
          return;
        }

        const incoming = cards[to];
        gsap.to(cards[from], { rotation: angleFor(from), duration: 0.35, ease: "power2.out" });
        gsap.to(incoming, {
          yPercent: 120,
          rotation: angleFor(to) + (to % 2 ? -8 : 8),
          duration: 0.38,
          ease: "power2.inOut",
          onComplete: () => {
            // Below the pile: lift it on top, then slide it up straight.
            current = to;
            restack();
            incoming.style.zIndex = String(count + 1);
            gsap.to(incoming, {
              yPercent: 0,
              rotation: 0,
              duration: 0.38,
              ease: "power2.out",
              onComplete: () => {
                restack();
                animating = false;
              },
            });
          },
        });
      });

      const isTopHalf = (clientY) => {
        const rect = trigger.getBoundingClientRect();
        return clientY - rect.top < rect.height / 2;
      };

      // Click / tap: top half → next, bottom half → previous. Enter/Space → next.
      const onClick = (e) => {
        if (swiped) {
          swiped = false;
          return;
        }
        if (e.detail === 0) go(1);
        else go(isTopHalf(e.clientY) ? 1 : -1);
      };
      const onKeyDown = (e) => {
        const dir = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key];
        if (!dir) return;
        e.preventDefault();
        go(dir);
      };
      // Horizontal swipe (vertical drags keep scrolling the page).
      const onPointerDown = (e) => {
        start = { x: e.clientX, y: e.clientY };
      };
      const onPointerUp = (e) => {
        if (!start) return;
        const dx = e.clientX - start.x;
        const dy = e.clientY - start.y;
        start = null;
        if (Math.abs(dx) < SWIPE_PX || Math.abs(dx) < Math.abs(dy)) return;
        swiped = true;
        go(dx < 0 ? 1 : -1);
      };
      const onPointerCancel = () => {
        start = null;
      };

      // Pointer-following arrow (fine pointers, full motion only).
      const panelPoint = (e) => {
        const rect = root.getBoundingClientRect();
        return { x: e.clientX - rect.left, y: e.clientY - rect.top };
      };
      const setX = gsap.quickTo(cursor, "x", { duration: 0.15, ease: "power2.out" });
      const setY = gsap.quickTo(cursor, "y", { duration: 0.15, ease: "power2.out" });
      let pointing = 0;
      gsap.set(cursor, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 });
      const cursorOn = () => finePointer.matches && !reduce.matches;
      const onEnter = contextSafe((e) => {
        if (!cursorOn()) return;
        const p = panelPoint(e);
        pointing = isTopHalf(e.clientY) ? 0 : 180;
        gsap.set(cursor, { x: p.x, y: p.y, rotation: pointing });
        gsap.to(cursor, {
          scale: 1,
          opacity: 1,
          duration: 0.3,
          ease: "back.out(2)",
          overwrite: "auto",
        });
      });
      const onMove = contextSafe((e) => {
        if (!cursorOn()) return;
        const p = panelPoint(e);
        setX(p.x);
        setY(p.y);
        const next = isTopHalf(e.clientY) ? 0 : 180;
        if (next !== pointing) {
          pointing = next;
          gsap.to(cursor, {
            rotation: next,
            duration: 0.25,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
      });
      const onLeave = contextSafe(() => {
        gsap.to(cursor, {
          scale: 0,
          opacity: 0,
          duration: 0.2,
          ease: "power2.in",
          overwrite: "auto",
        });
      });

      trigger.addEventListener("click", onClick);
      trigger.addEventListener("keydown", onKeyDown);
      trigger.addEventListener("pointerdown", onPointerDown);
      trigger.addEventListener("pointerup", onPointerUp);
      trigger.addEventListener("pointercancel", onPointerCancel);
      trigger.addEventListener("pointerenter", onEnter);
      trigger.addEventListener("pointermove", onMove);
      trigger.addEventListener("pointerleave", onLeave);
      return () => {
        trigger.removeEventListener("click", onClick);
        trigger.removeEventListener("keydown", onKeyDown);
        trigger.removeEventListener("pointerdown", onPointerDown);
        trigger.removeEventListener("pointerup", onPointerUp);
        trigger.removeEventListener("pointercancel", onPointerCancel);
        trigger.removeEventListener("pointerenter", onEnter);
        trigger.removeEventListener("pointermove", onMove);
        trigger.removeEventListener("pointerleave", onLeave);
        cards.forEach((card) => (card.style.zIndex = ""));
        root.removeAttribute("data-deck-enhanced");
      };
    },
    { scope: rootRef, dependencies: [count] },
  );

  return (
    <div
      ref={rootRef}
      className={styles.panel}
      role="region"
      aria-roledescription="carousel"
      aria-label={copy("Client testimonials")}
      data-testimonials
    >
      <div className={styles.deck}>
        {items.map((item, index) => (
          <article
            key={item.id}
            data-review-card
            className={styles.card}
            role="group"
            aria-roledescription="slide"
            aria-label={`${copy("Testimonial")} ${index + 1} ${copy("of")} ${count}`}
            aria-hidden={index !== active}
            style={{
              "--card-rotation": `${index === 0 ? 0 : angleFor(index)}deg`,
              zIndex: count - index,
            }}
          >
            <div className={styles.cardTop}>
              <p className={styles.cardRating}>
                <Stars rating={item.rating} />
                <span className="sr-only">
                  {copy("Rated")} {item.rating} {copy("out of 5")}
                </span>
              </p>
              <span className={styles.cardCount} aria-hidden="true">
                {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </span>
            </div>
            <blockquote lang="en-CA" className={styles.review}>
              <p>“{item.text}”</p>
            </blockquote>
            <div className={styles.reviewer}>
              <Image
                src={item.photo}
                width={48}
                height={48}
                alt=""
                sizes="48px"
                className={styles.photo}
              />
              <div>
                <p className={styles.name}>{item.name}</p>
                <p className={styles.verified}>
                  <BadgeCheck size={14} aria-hidden="true" />
                  {copy("Verified customer")}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
      <button type="button" data-deck-trigger className={styles.deckTrigger}>
        <span className="sr-only">
          {copy("Next testimonial (arrow keys: up or right for next, down or left for previous)")}
        </span>
      </button>
      <span data-deck-cursor className={styles.cursor} aria-hidden="true">
        <ArrowUp size={20} />
      </span>
      <div className={styles.progress} aria-hidden="true">
        {items.map((item, index) => (
          <span key={item.id} data-active={index === active} />
        ))}
      </div>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {copy("Testimonial")} {active + 1} {copy("of")} {count}
      </p>
    </div>
  );
}
