"use client";
import { Decor } from "@/components/seasonal/Seasonal";
import { useCopy } from "@/i18n/copy";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import useLoaderDone from "@/hooks/use-loader-done";
import styles from "./bookkeeping-binder-animation.module.css";

// Owner-supplied binder colors and illustrative records, retained from the approved component.
const folders = [
  {
    title: "Receipts",
    document: "Expense receipt",
    // Left page: research-based notes (canada.ca record keeping).
    notes: {
      title: "Keep the proof",
      lines: [
        "Every expense has a receipt or invoice",
        "Paper or properly scanned copies",
        "Kept six years",
      ],
    },
    rows: [
      ["Office supplies", "$48.50"],
      ["Software", "$29.00"],
      ["Travel", "$82.00"],
    ],
    total: "$159.50",
    color: "#243c61",
    edge: "#142440",
  },
  {
    title: "Transactions",
    document: "Transaction ledger",
    // Left page: research-based notes (canada.ca record keeping).
    notes: {
      title: "Record every entry",
      lines: [
        "All income and expenses recorded",
        "Each entry backed by a document",
        "Totals kept month by month",
      ],
    },
    rows: [
      ["Sales", "+$1,240"],
      ["Deposit", "+$850"],
      ["Supplies", "−$120"],
    ],
    total: "$1,970",
    color: "#47786c",
    edge: "#25493e",
  },
  {
    title: "Reconciliation",
    document: "Bank reconciliation",
    // Left page: research-based notes (canada.ca record keeping).
    notes: {
      title: "Match the bank",
      lines: [
        "Books checked against statements",
        "Differences found and corrected",
        "Done every month",
      ],
    },
    rows: [
      ["Bank balance", "$4,250"],
      ["Book balance", "$4,250"],
      ["Difference", "$0.00"],
    ],
    total: "Balanced",
    color: "#a96343",
    edge: "#70402c",
  },
  {
    title: "Reports",
    document: "Financial overview",
    // Left page: research-based notes (canada.ca record keeping).
    notes: {
      title: "Know your numbers",
      lines: [
        "Income and expenses by category",
        "Monthly and year-end reports",
        "Ready for your tax return",
      ],
    },
    rows: [
      ["Revenue", "$8,400"],
      ["Expenses", "$3,200"],
      ["Net income", "$5,200"],
    ],
    total: "$5,200",
    color: "#a78a4e",
    edge: "#705a31",
  },
  {
    title: "Tax-ready",
    document: "Year-end checklist",
    // Left page: research-based notes (canada.ca record keeping).
    notes: {
      title: "Ready at year end",
      lines: [
        "Records complete for filing",
        "Only the business share claimed",
        "Kept six years after the tax year",
      ],
    },
    rows: [
      ["Receipts", "✓"],
      ["Bank records", "✓"],
      ["Financial report", "✓"],
    ],
    total: "Ready for review",
    color: "#545b77",
    edge: "#333950",
  },
];

const FLIP_PAGES = 10;

const motionQuery = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (callback) => {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};
const getReducedMotion = () => window.matchMedia(motionQuery).matches;
const serverReducedMotion = () => true;
const subscribeVisibility = (callback) => {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
};
const getTabVisible = () => !document.hidden;
const serverTabVisible = () => false;

/**
 * The approved lever-arch binders, adapted from the supplied TSX to this JS project.
 * Pull-out, hardcover hinge, paper layers, rings and charts remain CSS 3D animations.
 * @param {{ className?: string }} props
 */
export function BookkeepingBinderAnimation({ className = "" }) {
  const copy = useCopy();

  const root = useRef(null);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [visible, setVisible] = useState(false);
  const ready = useLoaderDone();
  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    getReducedMotion,
    serverReducedMotion,
  );
  const tabVisible = useSyncExternalStore(subscribeVisibility, getTabVisible, serverTabVisible);
  const animated = ready && !reducedMotion;
  const motionPaused = !visible || !tabVisible;
  const cycle = animated && !motionPaused && !hovered && !focused && !touching;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.15,
    });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!touching) return;
    const release = () => setTouching(false);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    return () => {
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
  }, [touching]);

  useEffect(() => {
    if (!cycle) return;
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % folders.length), 5600);
    return () => window.clearTimeout(timer);
  }, [cycle, active]);

  const folder = copy(folders[active]);

  return (
    <div
      ref={root}
      className={`${styles.root} ${className}`}
      data-bookkeeping-binders
      data-animated={animated || undefined}
      data-motion-paused={motionPaused || undefined}
    >
      <div
        className={styles.files}
        role="group"
        aria-label={copy("Illustrative bookkeeping files")}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setHovered(true);
        }}
        onPointerLeave={() => setHovered(false)}
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse") setTouching(true);
        }}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
        }}
      >
        {/* Keyed so each binder fades in fresh; the fade lives here, not on the
            binder, because animating opacity there would flatten its 3D. */}
        <div key={active} className={styles.openStage} aria-hidden="true">
          <div
            className={styles.extracted}
            style={{
              "--paper": folder.color,
              "--edge": folder.edge,
              "--start": `${(active - 2) * 49}px`,
            }}
          >
            <div className={styles.bookBack} />
            <Decor slot="bookkeeping.binder" />
            <div className={styles.bookPages}>
              <div className={styles.document}>
                <div className={styles.docBrand}>
                  WADOTAX <span>00{active + 1}</span>
                </div>
                <strong className={styles.docTitle}>{folder.document}</strong>
                <span className={styles.docMeta}>{copy("ILLUSTRATIVE RECORD")}</span>
                {folder.rows.map(([name, amount]) => (
                  <span className={styles.docRow} key={name}>
                    <span>{name}</span>
                    <b>{amount}</b>
                  </span>
                ))}
                {active === 3 ? (
                  <div className={styles.chart}>
                    {[32, 57, 44, 75, 63, 96].map((height, index) => (
                      <span key={index} style={{ height: `${height}%` }} />
                    ))}
                  </div>
                ) : null}
                <div className={styles.total}>{folder.total}</div>
              </div>
            </div>
            {/* Pages riffled over once the cover opens, landing under the left
                page, so the binder reads as full of records. */}
            {Array.from({ length: FLIP_PAGES }, (_, i) => (
              <div key={i} className={styles.flip} style={{ "--i": i }} />
            ))}
            <div className={styles.cover}>
              <div className={styles.coverOut}>
                {/* Original logo file, unaltered, on a white label plate. */}
                <span className={styles.logoPlate}>
                  <Image src="/brand/wadotax-logo.svg" alt="" width={30} height={28} unoptimized />
                </span>
                <strong>{folder.title}</strong>
              </div>
              <div className={styles.coverIn}>
                {/* The second page: what we keep and why, from CRA guidance. */}
                <div className={styles.leftPage}>
                  <div className={styles.docBrand}>
                    {copy("CRA NOTES")} <span>{String(active + 1).padStart(3, "0")}</span>
                  </div>
                  <strong className={styles.docTitle}>{folder.notes.title}</strong>
                  <ul className={styles.noteList}>
                    {folder.notes.lines.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <span className={styles.source}>{copy("Based on canada.ca record keeping")}</span>
                </div>
              </div>
            </div>
            <div className={styles.rings}>
              <i />
              <i />
            </div>
          </div>
        </div>

        <div className={styles.shelf}>
          {copy(folders).map((item, index) => (
            <button
              key={item.title}
              type="button"
              className={`${styles.file} ${active === index ? styles.selected : ""}`}
              aria-label={item.title}
              aria-pressed={active === index}
              data-binder={index}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setActive(index);
              }}
              onFocus={() => setActive(index)}
              onClick={() => setActive(index)}
              onKeyDown={(event) => {
                let next;
                if (event.key === "ArrowRight") next = (index + 1) % folders.length;
                else if (event.key === "ArrowLeft")
                  next = (index + folders.length - 1) % folders.length;
                else if (event.key === "Home") next = 0;
                else if (event.key === "End") next = folders.length - 1;
                if (next === undefined) return;
                event.preventDefault();
                event.currentTarget.parentElement.querySelectorAll("button")[next].focus();
              }}
              style={{ "--paper": item.color, "--edge": item.edge }}
            >
              <span className={styles.spine} aria-hidden="true">
                <span className={styles.label}>
                  <span className={styles.mark}>W</span>
                  <small>0{index + 1}</small>
                  <strong>{item.title}</strong>
                </span>
                <span className={styles.hole} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BookkeepingBinderAnimation;
