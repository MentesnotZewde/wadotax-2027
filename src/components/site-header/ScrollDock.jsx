"use client";
import { useCopy } from "@/i18n/copy";

import { useEffect, useRef } from "react";
import NavLink from "./NavLink";
import { NAV_ITEMS } from "./nav-items";
import styles from "./SiteHeader.module.css";

const IN_MS = 980; // flight time from the bar to the dock
const OUT_MS = 720; // flight time back to the bar
const STAGGER = 70;
const IDLE_MS = 2600; // compact screens tuck after this long
const PEEK_MS = 4200; // a tap on a tucked dock keeps it out this long
const CLEAR_MS = 350; // text must stay clear this long before the dock returns
const HIDE_GAP = 28; // slide away when the dock bottom is this close to the footer
const SHOW_GAP = 70; // come back only once the gap is larger (hysteresis)

const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * Desktop scroll dock (kikibhaur.co-style). As the top bar scrolls away, each
 * link flies out of the bar (pop, arc, tilt, staggered) into a fixed stack on
 * the left; scrolling back up flies them home. Once docked it:
 *   - tucks to a 4px sliver whenever it would cover page text (hover, focus or
 *     a tap brings it back),
 *   - also tucks after IDLE_MS on compact desktops (< 1200px),
 *   - slides fully away near the footer.
 * Reduced motion: the links move without a flight and the CSS drops transitions.
 */
export default function ScrollDock() {
  const copy = useCopy();

  const dockRef = useRef(null);

  useEffect(() => {
    const dock = dockRef.current;
    const header = dock.closest("[data-site-header]");
    const bar = header.querySelector("[data-header-bar]");
    const barLabels = header.querySelectorAll("[data-bar-nav] [data-nav-label]");
    const footer = document.querySelector("footer");
    const desktop = window.matchMedia("(min-width: 992px)");
    const compact = window.matchMedia("(max-width: 1199px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const range = document.createRange();

    const items = [...dock.querySelectorAll("a")].map((el, i) => ({
      el,
      to: el.querySelector("[data-nav-label]"),
      from: barLabels[i],
      p: 0,
      wait: 0,
      tilt: i % 2 ? 4 : -4,
    }));

    let docked = false;
    let goal = 0;
    let flying = 0;
    let lastTime = 0;
    let ticking = 0;
    let away = false;
    let covering = false;
    let idle = false;
    let peek = false;
    let tuckTimer = 0;
    let clearTimer = 0;
    let peekTimer = 0;

    dock.inert = true;

    const textBox = (node) => {
      range.selectNodeContents(node);
      return range.getBoundingClientRect();
    };

    const syncTuck = () => {
      const tucked = docked && goal === 1 && !flying && !peek && (covering || idle);
      dock.toggleAttribute("data-tucked", tucked);
    };

    // p runs from 0 (sitting exactly on the bar link) to 1 (resting in the dock).
    // Transform origin is the link's top-left corner (see CSS).
    const place = (it, base) => {
      const { p } = it;
      if (p >= 1) {
        it.el.style.transform = "";
        it.el.style.setProperty("--box", "1");
        return;
      }
      const target = textBox(it.from);
      const q = clamp((p - 0.22) / 0.78);
      const ex = q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2;
      const ey = q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2;
      const pop = goal && p < 0.22 ? Math.sin((Math.PI * p) / 0.22) : 0;
      const arc = Math.sin(Math.PI * q);
      // The dock is smaller than the bar, so the label also scales down in flight.
      const scale = 1 + (it.s0 - 1) * (1 - ex);
      const dx = (target.left - (base.left + it.lx) - it.s0 * it.tx) * (1 - ex);
      const dy = (target.top - (base.top + it.ly) - it.s0 * it.ty) * (1 - ey);
      it.el.style.transform =
        `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px) ` +
        `rotate(${(arc * it.tilt).toFixed(2)}deg) ` +
        `scale(${(scale * (1 + 0.09 * pop + 0.05 * arc)).toFixed(3)})`;
      it.el.style.setProperty("--box", clamp(p / 0.1).toFixed(3));
    };

    const placeAll = () => {
      const base = dock.getBoundingClientRect();
      items.forEach((it) => place(it, base));
    };

    // Does any page text (outside the dock) sit under or right beside the dock?
    const coversText = (r) => {
      const pad = 8;
      const L = r.left - pad;
      const R = r.right + pad;
      const T = r.top - pad;
      const B = r.bottom + pad;
      const seen = new Set();
      for (let y = r.top + 4; y < r.bottom; y += 10) {
        for (let x = r.left + 4; x < R; x += 18) {
          let depth = 0;
          for (const el of document.elementsFromPoint(x, y)) {
            if (dock.contains(el)) continue;
            if (++depth > 3) break;
            if (seen.has(el)) continue;
            seen.add(el);
            for (const node of el.childNodes) {
              if (node.nodeType !== 3 || !node.data.trim()) continue;
              range.selectNodeContents(node);
              for (const c of range.getClientRects()) {
                if (c.right > L && c.left < R && c.bottom > T && c.top < B) return true;
              }
            }
          }
        }
      }
      return false;
    };

    // While docked and settled: keep clear of the footer and of page text.
    const measure = () => {
      const rect = dock.getBoundingClientRect();
      if (footer) {
        const gap = footer.getBoundingClientRect().top - rect.bottom;
        away = away ? gap <= SHOW_GAP : gap < HIDE_GAP;
        dock.toggleAttribute("data-away", away);
        dock.inert = away;
      }
      const over = !away && coversText(rect);
      if (over) {
        clearTimeout(clearTimer);
        clearTimer = 0;
        covering = true;
      } else if (covering && !clearTimer) {
        clearTimer = setTimeout(() => {
          clearTimer = 0;
          covering = false;
          syncTuck();
        }, CLEAR_MS);
      }
      syncTuck();
    };

    const settle = () => {
      flying = 0;
      if (goal) {
        measure();
        if (compact.matches) {
          tuckTimer = setTimeout(() => {
            idle = true;
            syncTuck();
          }, IDLE_MS);
        }
        return;
      }
      // Back in the bar: hand over to the real links, which sit in the same place.
      header.removeAttribute("data-lifted");
      dock.removeAttribute("data-docked");
    };

    const frame = (now) => {
      const dt = Math.min(now - lastTime, 48);
      let busy = false;
      lastTime = now;
      items.forEach((it) => {
        if (it.wait > 0) {
          it.wait -= dt;
          busy = true;
          return;
        }
        it.p = clamp(it.p + (goal ? dt / IN_MS : -dt / OUT_MS));
        if (it.p !== goal) busy = true;
      });
      placeAll();
      if (busy) flying = requestAnimationFrame(frame);
      else settle();
    };

    const setDock = (on, instant) => {
      if (on === docked) return;
      docked = on;
      goal = on ? 1 : 0;
      clearTimeout(tuckTimer);
      clearTimeout(clearTimer);
      clearTimer = 0;
      cancelAnimationFrame(flying);
      flying = 0;
      idle = false;
      covering = false;
      away = false;
      dock.removeAttribute("data-away");
      dock.removeAttribute("data-tucked");
      dock.inert = !on;
      if (on) {
        header.setAttribute("data-lifted", "");
        dock.setAttribute("data-docked", "");
      }

      // Where each label sits inside its own dock link, untransformed.
      items.forEach((it, i) => {
        const keep = it.el.style.transform;
        it.el.style.transform = "none";
        const a = textBox(it.to);
        const b = it.el.getBoundingClientRect();
        it.tx = a.left - b.left;
        it.ty = a.top - b.top;
        it.lx = it.el.offsetLeft;
        it.ly = it.el.offsetTop;
        it.s0 = textBox(it.from).height / a.height || 1;
        it.el.style.transform = keep;
        it.wait = (on ? i : items.length - 1 - i) * STAGGER;
      });

      if (instant || reduce.matches) {
        items.forEach((it) => {
          it.p = goal;
          it.wait = 0;
        });
        placeAll();
        settle();
        return;
      }
      placeAll();
      lastTime = performance.now();
      flying = requestAnimationFrame(frame);
    };

    const update = () => {
      ticking = 0;
      if (!desktop.matches) {
        setDock(false, true);
        return;
      }
      const r = bar.getBoundingClientRect();
      const h = r.height || 1;
      const passed = -r.top;
      if (!docked && passed > h * 0.34) setDock(true, passed > h + 60);
      else if (docked && passed < h * 0.2) setDock(false, false);
      else if (docked && goal && !flying) measure();
    };

    const onScroll = () => {
      if (!ticking) ticking = requestAnimationFrame(update);
    };

    // Touch screens have no hover: the first tap on a tucked dock brings it
    // out, the second follows the link.
    let pointerType = "mouse";
    const onPointerDown = (e) => {
      pointerType = e.pointerType;
    };
    const onClick = (e) => {
      if (!dock.hasAttribute("data-tucked") || pointerType === "mouse" || e.detail === 0) return;
      e.preventDefault();
      peek = true;
      syncTuck();
      clearTimeout(peekTimer);
      peekTimer = setTimeout(() => {
        peek = false;
        syncTuck();
      }, PEEK_MS);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    desktop.addEventListener("change", onScroll);
    dock.addEventListener("pointerdown", onPointerDown);
    dock.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(flying);
      cancelAnimationFrame(ticking);
      clearTimeout(tuckTimer);
      clearTimeout(clearTimer);
      clearTimeout(peekTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      desktop.removeEventListener("change", onScroll);
      dock.removeEventListener("pointerdown", onPointerDown);
      dock.removeEventListener("click", onClick);
      header.removeAttribute("data-lifted");
    };
  }, []);

  return (
    <nav
      ref={dockRef}
      aria-label={copy("Quick navigation")}
      className={styles.dock}
      suppressHydrationWarning
    >
      <ul>
        {copy(NAV_ITEMS).map((item) => (
          <li key={item.href}>
            <NavLink item={item} variant="dock" />
          </li>
        ))}
      </ul>
    </nav>
  );
}
