"use client";
import { useCopy } from "@/i18n/copy";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import NavMark from "./NavMark";
import { DROPDOWN_LINKS } from "./nav-items";
import styles from "./SiteHeader.module.css";

/**
 * Top-bar "Services" item: a disclosure button with a dropdown of services,
 * like the wadotax.ca header. Opens on mouse hover or click/Enter/Space;
 * closes on leave, Escape, an outside click, focus leaving it, a link click
 * or the links lifting into the scroll dock.
 */
export default function ServicesMenu({ item }) {
  const copy = useCopy();

  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const hovering = useRef(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const root = rootRef.current;
    const onPointerDown = (e) => {
      if (!root.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      root.querySelector("button").focus();
    };
    // Once the links lift into the scroll dock, Services flies like the
    // others, so the dropdown closes instead of riding up with the bar.
    const header = root.closest("[data-site-header]");
    const onScroll = () => {
      if (header?.hasAttribute("data-lifted")) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  const onPointerEnter = (e) => {
    if (e.pointerType !== "mouse") return;
    hovering.current = true;
    setOpen(true);
  };
  const onPointerLeave = (e) => {
    if (e.pointerType !== "mouse") return;
    hovering.current = false;
    setOpen(false);
  };
  const onBlur = (e) => {
    if (!rootRef.current.contains(e.relatedTarget)) setOpen(false);
  };

  return (
    <div
      ref={rootRef}
      className={styles.dropdown}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onBlur={onBlur}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        className={styles.link}
        // A hover-opened menu stays open on click; otherwise click toggles.
        onClick={() => setOpen((o) => hovering.current || !o)}
      >
        <span data-nav-label className={styles.label}>
          {item.label}
        </span>
        <ChevronDown size={16} strokeWidth={2.25} aria-hidden="true" className={styles.chevron} />
        <NavMark />
      </button>
      <div id={panelId} data-open={open} inert={!open} className={styles.panel}>
        <ul>
          <li>
            <a href={item.href} className={styles.panelAll} onClick={() => setOpen(false)}>
              {copy("All services")}
            </a>
          </li>
          {copy(DROPDOWN_LINKS).map((link) => (
            <li key={link.href}>
              <a href={link.href} className={styles.panelLink} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
