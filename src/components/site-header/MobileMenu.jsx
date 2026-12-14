"use client";
import { useCopy } from "@/i18n/copy";
import LanguageSwitch from "./LanguageSwitch";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { CONTACT, SOCIALS } from "@/components/layout/footer/content";
import NavCta from "./NavCta";
import NavLink from "./NavLink";
import { NAV_ITEMS, SERVICE_LINKS } from "./nav-items";
import styles from "./SiteHeader.module.css";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Menu toggle and full-screen menu for screens narrower than 992px. */
export default function MobileMenu() {
  const copy = useCopy();

  const toggleRef = useRef(null);
  const menuRef = useRef(null);
  const wasOpen = useRef(false);
  const [open, setOpen] = useState(false);

  // Close on route change.
  const pathname = usePathname();
  const [seenPath, setSeenPath] = useState(pathname);
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setOpen(false);
  }

  // Grow the reveal circle from the toggle's centre to the farthest corner.
  const openMenu = () => {
    const toggle = toggleRef.current.getBoundingClientRect();
    const x = toggle.left + toggle.width / 2;
    const y = toggle.top + toggle.height / 2;
    const { innerWidth: w, innerHeight: h } = window;
    const radius =
      Math.max(
        ...[
          [0, 0],
          [w, 0],
          [0, h],
          [w, h],
        ].map(([cx, cy]) => Math.hypot(cx - x, cy - y)),
      ) + 24;
    const menu = menuRef.current;
    const top = menu.getBoundingClientRect().top;
    menu.style.setProperty("--menu-x", `${x}px`);
    menu.style.setProperty("--menu-y", `${y - top}px`);
    menu.style.setProperty("--menu-r", `${radius}px`);
    setOpen(true);
  };

  // "Stuck" toggle style once the page has scrolled.
  useEffect(() => {
    const header = toggleRef.current.closest("[data-site-header]");
    const onScroll = () => header.toggleAttribute("data-stuck", window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on hash navigation and when the viewport grows to desktop.
  useEffect(() => {
    const close = () => setOpen(false);
    const desktop = window.matchMedia("(min-width: 992px)");
    window.addEventListener("hashchange", close);
    desktop.addEventListener("change", close);
    return () => {
      window.removeEventListener("hashchange", close);
      desktop.removeEventListener("change", close);
    };
  }, []);

  // While open: lock scroll, trap focus, close on Escape. Return focus on close.
  useEffect(() => {
    const header = toggleRef.current.closest("[data-site-header]");
    header.toggleAttribute("data-menu-open", open);
    if (!open) {
      if (wasOpen.current) toggleRef.current.focus();
      wasOpen.current = false;
      return;
    }
    wasOpen.current = true;
    const html = document.documentElement;
    const previousOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    menuRef.current.querySelector("a")?.focus({ preventScroll: true });

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = [toggleRef.current, ...menuRef.current.querySelectorAll(FOCUSABLE)];
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (!items.includes(document.activeElement)) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      html.style.overflow = previousOverflow;
    };
  }, [open]);

  const onMenuClick = (event) => {
    if (event.target.closest("a")) setOpen(false);
  };

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? copy("Close menu") : copy("Open menu")}
        className={styles.toggle}
        onClick={() => (open ? setOpen(false) : openMenu())}
      >
        <span aria-hidden="true" className={styles.burger}>
          <span />
          <span />
          <span />
        </span>
      </button>

      <div
        id="site-menu"
        suppressHydrationWarning
        ref={menuRef}
        data-open={open}
        inert={!open}
        className={styles.menu}
        onClick={onMenuClick}
      >
        <div className={styles.menuInner}>
          <nav aria-label={copy("Mobile navigation")}>
            <ul className={styles.menuList}>
              {copy(NAV_ITEMS).map((item, i) => (
                <li key={item.href} style={{ "--d": `${110 + i * 60}ms` }}>
                  <NavLink item={item} variant="menu" />
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.menuExtra} style={{ "--d": "350ms" }}>
            <LanguageSwitch />
            <hr className={styles.menuRule} />
            <p className={styles.menuHeading}>{copy("Our Services")}</p>
            <ul className={styles.tags}>
              {copy(SERVICE_LINKS).map((item) => (
                <li key={item.href}>
                  <NavLink item={item} variant="tag" />
                </li>
              ))}
            </ul>
            <NavCta className={styles.menuCta} visible={open} />
            <p className={styles.menuContact}>
              <a href={copy(CONTACT).phoneHref}>{copy(CONTACT).phone}</a>
              <a href={`mailto:${copy(CONTACT).email}`}>{copy(CONTACT).email}</a>
            </p>
            <ul className={styles.socials}>
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} ${copy("(opens in a new tab)")}`}
                  >
                    <svg viewBox={social.viewBox} aria-hidden="true" focusable="false">
                      <path d={social.path} fill="currentColor" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
