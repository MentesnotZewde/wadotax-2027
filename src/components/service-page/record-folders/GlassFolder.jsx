"use client";
import { useCopy } from "@/i18n/copy";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./RecordFolders.module.css";

/*
 * A record folder, drawn as an object: a back panel, the files it holds and a
 * front panel hinged on its bottom edge. Hover leans the front and lifts the
 * files; a click, tap, Enter or Space opens it and fans them out.
 *
 * Adapted from the owner-supplied "Glass Folder Cards" component: rewritten
 * in JavaScript with a CSS module, Lexend and the brand tokens, and restyled
 * like the rest of the site (flat navy / yellow, white front, navy outline and
 * offset shadow). Its generated artwork, frosted glass, add-file key and menu
 * are not used: the files are sample record types, not documents, so nothing
 * here can be uploaded or opened.
 *
 * The stage is drawn at 340 × 272 and scaled to `width`.
 */
const W = 340;
const H = 272;
const HEADROOM = 160; // room for the files when they rise out
const FRONT_H = H - 74;

const BACK_PATH =
  "M0 56A22 22 0 0 1 22 34L146 34C170 34 172 0 198 0L318 0A22 22 0 0 1 340 22L340 250A22 22 0 0 1 318 272L22 272A22 22 0 0 1 0 250Z";
const FRONT_PATH = `M0 22A22 22 0 0 1 22 0L118 0C144 0 146 32 172 32L318 32A22 22 0 0 1 340 54L340 ${FRONT_H - 22}A22 22 0 0 1 318 ${FRONT_H}L22 ${FRONT_H}A22 22 0 0 1 0 ${FRONT_H - 22}Z`;

/* Fixed small offsets so the sheets never sit perfectly square. */
const JITTER = [
  ["-3px", "-1.1deg"],
  ["2px", "0.9deg"],
  ["-1px", "-0.4deg"],
  ["3px", "1.2deg"],
];

const fanSlot = (i, n) => (n <= 1 ? 0 : (i / (n - 1)) * 2 - 1);

export default function GlassFolder({
  label,
  meta,
  files,
  back = "navy",
  width = 180,
  delay = 0,
  entrance = true,
  copy: isCopy = false,
}) {
  const copy = useCopy();

  const root = useRef(null);
  const hit = useRef(null);
  const [open, setOpen] = useState(false);
  const [entered, setEntered] = useState(false);
  const k = width / W;

  // One entrance on first view. The folder is only hidden for it once JS is
  // running (data-armed), so no-JS and reduced motion show it complete.
  useEffect(() => {
    const el = root.current;
    if (!el || !entrance || typeof IntersectionObserver === "undefined") return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    el.dataset.armed = "";
    let t = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        t = window.setTimeout(() => setEntered(true), delay);
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(t);
    };
  }, [delay, entrance]);

  // A slight tilt follows a fine pointer, written as CSS variables.
  useEffect(() => {
    const el = root.current;
    if (!el) return undefined;
    let raf = 0;
    let px = 0;
    let py = 0;
    const write = () => {
      raf = 0;
      el.style.setProperty("--gf-px", px.toFixed(3));
      el.style.setProperty("--gf-py", py.toFixed(3));
    };
    const move = (e) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width) * 2 - 1;
      py = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(write);
    };
    const leave = () => {
      px = 0;
      py = 0;
      if (!raf) raf = requestAnimationFrame(write);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Escape or a press outside closes an open folder.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      hit.current?.focus();
    };
    const onDown = (e) => {
      if (!root.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className={styles.folder}
      data-back={back}
      data-open={open || undefined}
      data-entered={entered || undefined}
      style={{ width, height: (H + HEADROOM) * k }}
    >
      <div
        className={styles.stage}
        style={{ transform: `translateY(${HEADROOM * k}px) scale(${k})` }}
      >
        <div className={styles.tilt}>
          <div className={styles.backLayer} aria-hidden="true">
            <div className={styles.back} style={{ clipPath: `path('${BACK_PATH}')` }} />
            <svg className={`${styles.rim} ${styles.backRim}`} viewBox={`0 0 ${W} ${H}`}>
              <path d={BACK_PATH} />
            </svg>
          </div>

          {/* The files: behind the front, read out as a list. */}
          <ul className={styles.files} aria-label={`${label}: ${copy("what this folder holds")}`}>
            {files.map((file, v) => (
              <li
                key={file.name}
                className={styles.sheet}
                style={{
                  "--gf-slot": fanSlot(v, files.length),
                  "--gf-depth": files.length - 1 - v,
                  "--gf-jx": JITTER[v % JITTER.length][0],
                  "--gf-jr": JITTER[v % JITTER.length][1],
                  zIndex: v + 1,
                }}
              >
                <span className={styles.sheetHead}>
                  <span className={styles.sheetName}>{file.name}</span>
                  {file.meta ? <span className={styles.sheetMeta}>{file.meta}</span> : null}
                </span>
                <span className={styles.lines} aria-hidden="true">
                  <i style={{ width: "86%" }} />
                  <i style={{ width: "92%" }} />
                  <i style={{ width: "64%" }} />
                  <i style={{ width: "88%" }} />
                  <i style={{ width: "42%" }} />
                </span>
              </li>
            ))}
          </ul>

          {/* The offset shadow sits on this wrapper, outside the clipped front. */}
          <div className={styles.frontLayer}>
            <div className={styles.front} style={{ clipPath: `path('${FRONT_PATH}')` }}>
              <svg
                className={`${styles.rim} ${styles.frontRim}`}
                viewBox={`0 0 ${W} ${FRONT_H}`}
                aria-hidden="true"
              >
                <path d={FRONT_PATH} />
              </svg>
              <button
                ref={hit}
                tabIndex={isCopy ? -1 : undefined}
                type="button"
                className={styles.hit}
                aria-expanded={open}
                aria-label={`${open ? copy("Close the folder") : copy("Open the folder")} ${label}`}
                onClick={() => setOpen((o) => !o)}
              />
              <Image
                className={styles.logo}
                src="/brand/wadotax-logo.svg"
                alt=""
                width={38}
                height={36}
                unoptimized
              />
              <div className={styles.label}>
                <span className={styles.title}>{label}</span>
                <span className={styles.meta}>{meta}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
