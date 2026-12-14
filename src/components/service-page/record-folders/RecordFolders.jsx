"use client";
import { useCopy } from "@/i18n/copy";

import { useCallback, useEffect, useRef, useState } from "react";
import GlassFolder from "./GlassFolder";
import styles from "./RecordFolders.module.css";

const GAP = 20;
const SPEED = 36; // px per second

/**
 * The record folders as a slow, endless carousel (owner request 2026-12-11).
 * The folders are rendered three times (enough to fill a wide screen) and the track's scroll position moves on
 * every frame, wrapping after one set, so the line never ends. It holds while
 * a folder is hovered, open or focused, while a finger is on it, off screen
 * and in background tabs, then carries on by itself. The track stays a native
 * scroller, so people can still swipe or scroll it. Reduced motion never
 * moves: one set of folders that snap as they are scrolled.
 */
export default function RecordFolders({ folders }) {
  const copy = useCopy();

  const root = useRef(null);
  const track = useRef(null);
  const [width, setWidth] = useState(180);
  const [moving, setMoving] = useState(false);

  const measure = useCallback(() => {
    const el = root.current;
    if (!el) return;
    const inner = el.clientWidth;
    setWidth(Math.round(Math.min(180, Math.max(150, inner * 0.45))));
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return undefined;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);

  // Only duplicate the folders and move once JS runs without reduced motion.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setMoving(!mq.matches);
    const id = requestAnimationFrame(sync);
    mq.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(id);
      mq.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const el = track.current;
    const box = root.current;
    if (!moving || !el || !box) return undefined;

    let visible = false;
    let touchUntil = 0;
    let pos = el.scrollLeft;
    let last = 0;
    let raf = 0;

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(box);

    // A finger on the track holds it, and for a moment after it lifts.
    const down = (e) => {
      if (e.pointerType !== "mouse") touchUntil = Infinity;
    };
    const up = (e) => {
      if (e.pointerType !== "mouse") touchUntil = performance.now() + 2500;
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);

    const held = () =>
      !visible ||
      document.hidden ||
      performance.now() < touchUntil ||
      el.querySelector("[data-slide]:hover, [data-open]") ||
      el.contains(document.activeElement);

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = last ? Math.min(now - last, 64) / 1000 : 0;
      last = now;
      // Someone scrolled it by hand: carry on from there.
      if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft;
      if (held()) return;
      // One full set of folders: where the copy of the first one starts.
      const slides = el.querySelectorAll("[data-slide]");
      const loop = slides[folders.length].offsetLeft - slides[0].offsetLeft;
      pos += SPEED * dt;
      if (pos >= loop) pos -= loop;
      el.scrollLeft = pos;
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [moving, width, folders.length]);

  const sets = moving ? [0, 1, 2] : [0];

  return (
    <div ref={root} className={styles.carousel}>
      <div
        ref={track}
        className={styles.track}
        data-moving={moving || undefined}
        style={{ gap: GAP, "--gap": `${GAP}px` }}
        role="region"
        aria-label={copy("How your records are organized")}
        tabIndex={0}
      >
        {sets.map((set) =>
          folders.map((folder, i) => (
            <div
              key={`${set}-${folder.label}`}
              className={styles.slide}
              data-slide
              // The copies only continue the loop: hidden from assistive
              // technology and skipped by the keyboard, but still respond to
              // the pointer (inert would block hover and clicks).
              aria-hidden={set ? "true" : undefined}
            >
              <GlassFolder
                {...folder}
                width={width}
                delay={i * 140}
                entrance={!set}
                copy={Boolean(set)}
              />
            </div>
          )),
        )}
      </div>
      <p className={styles.hint}>{copy("Hover over or tap a folder to see the files inside")}</p>
    </div>
  );
}
