"use client";
import { useCopy } from "@/i18n/copy";
import { Decor } from "@/components/seasonal/Seasonal";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { LOGO, RIBBON, RIBBON_ENTRY, W_STROKE } from "./logo-paths";
import { INTRO_SEEN_ATTR, LOADER_DONE_EVENT } from "./constants";

gsap.registerPlugin(useGSAP);

/**
 * Wado Tax 2027 intro loader.
 *
 * 1. A thin ribbon swoops in, draws the W as it passes through, and swoops out.
 * 2. The navy tile lands behind the W; the W turns light and settles into the logo's own W.
 * 3. The Ge'ez letters, WADOTAX, SERVICES and the year badge pop in; the year counts up.
 * 4. A brush stroke sweeps the loader away.
 *
 * Plays on the first page opened in a tab and on every refresh (see INTRO_SCRIPT).
 * Other pages opened by links in the same tab skip it. Skipped for prefers-reduced-motion.
 * Dispatches LOADER_DONE_EVENT on window when finished; see src/hooks/use-loader-done.js.
 */
export default function SiteLoader({ year = 2027 }) {
  const copy = useCopy();

  const [visible, setVisible] = useState(true);
  const [logoReady, setLogoReady] = useState(false);
  const root = useRef(null);
  const yearText = useRef(null);

  useGSAP(
    () => {
      const html = document.documentElement;

      // Intro already played in this visit: hidden by CSS; just signal done.
      if (html.hasAttribute(INTRO_SEEN_ATTR)) {
        window.__wadotaxLoaded = true;
        window.dispatchEvent(new Event(LOADER_DONE_EVENT));
        setVisible(false);
        return;
      }

      const hasHero = Boolean(document.querySelector("[data-hero]"));
      const previousRestoration = window.history.scrollRestoration;
      const showHero = () => {
        if (hasHero) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      };
      if (hasHero) window.history.scrollRestoration = "manual";
      showHero();

      const finish = () => {
        html.style.overflow = "";
        showHero();
        window.__wadotaxLoaded = true;
        window.dispatchEvent(new Event(LOADER_DONE_EVENT));
        setVisible(false);
      };

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finish();
        return () => {
          if (hasHero) window.history.scrollRestoration = previousRestoration;
        };
      }

      const el = root.current;
      const q = (s) => el.querySelector(s);
      const ribbon = q("[data-ribbon]");
      const ink = q("[data-ink]");
      const fill = q("[data-wfill]");
      const tile = q("[data-tile]");
      const bg = q("[data-bg]");
      const logo = q("[data-logo]");
      const pops = gsap.utils.toArray("[data-pop]", el);
      const light = getComputedStyle(el).getPropertyValue("--background-secondary").trim();

      const rLen = ribbon.getTotalLength();
      const eLen = q("[data-ribbon-entry]").getTotalLength();
      const wLen = ink.getTotalLength();
      const bLen = bg.getTotalLength();
      const seg = rLen * 0.12; // length of the travelling ribbon piece
      const D1 = 2.1; // seconds for the ribbon to travel the whole line
      const at = (len) => D1 * (len / (rLen + seg)); // when the ribbon head reaches `len`
      const tHead = at(eLen);
      const tW = at(eLen + wLen);
      const T0 = 0.3;
      const tPop = T0 + tW + 0.35;
      const exit = tPop + pops.length * 0.05 + 1;

      // Starting pose
      gsap.set(ribbon, {
        attr: { "stroke-dasharray": `${seg} ${rLen + seg}`, "stroke-dashoffset": seg },
      });
      gsap.set(ink, { attr: { "stroke-dasharray": wLen, "stroke-dashoffset": wLen } });
      gsap.set(bg, { attr: { "stroke-dasharray": `${bLen} ${bLen}` } });
      gsap.set([tile, ...pops], { scale: 0, transformOrigin: "50% 50%", visibility: "visible" });
      gsap.set(pops, { rotation: () => gsap.utils.random(-25, 25) });
      html.style.overflow = "hidden";

      const count = { value: year - 27 };

      gsap
        .timeline({ onComplete: finish })
        // 1. Ribbon travels the line, thickening in and thinning out, drawing the W on the way
        .to(ribbon, { attr: { "stroke-width": 11 }, duration: 0.45, ease: "power2.out" }, T0)
        .to(ribbon, { attr: { "stroke-dashoffset": -rLen }, duration: D1, ease: "none" }, T0)
        .to(
          ribbon,
          { attr: { "stroke-width": 0 }, duration: 0.45, ease: "power2.in" },
          T0 + D1 - 0.45,
        )
        .set(ink, { opacity: 1 }, T0 + tHead)
        .to(
          ink,
          { attr: { "stroke-dashoffset": 0 }, duration: tW - tHead, ease: "none" },
          T0 + tHead,
        )
        // 2. Tile lands, W turns light and settles into the real logo letter
        .to(tile, { scale: 1, duration: 0.55, ease: "back.out(2.2)" }, T0 + tW - 0.05)
        .to(ink, { stroke: light, duration: 0.25 }, T0 + tW + 0.05)
        .to(fill, { opacity: 1, duration: 0.3 }, T0 + tW + 0.3)
        .to(ink, { opacity: 0, duration: 0.3 }, T0 + tW + 0.3)
        // 3. Letters and badge pop in; the year counts up
        .call(() => setLogoReady(true), [], tPop)
        .to(
          pops,
          { scale: 1, rotation: 0, duration: 0.6, ease: "back.out(2.2)", stagger: 0.05 },
          tPop,
        )
        .to(
          count,
          {
            value: year,
            duration: 1.1,
            ease: "power2.out",
            onUpdate: () => {
              if (yearText.current) yearText.current.textContent = String(Math.round(count.value));
            },
          },
          tPop + pops.length * 0.05 - 0.2,
        )
        // 4. Logo lifts away; the brush stroke sweeps the screen clear
        .to(logo, { opacity: 0, y: -30, scale: 0.9, duration: 0.45, ease: "power2.in" }, exit)
        .set(el, { backgroundColor: "transparent" }, exit + 0.1)
        .to(
          bg,
          {
            attr: { "stroke-dashoffset": -bLen * 0.5, "stroke-width": 500 },
            x: 900,
            y: 1200,
            duration: 0.8,
            ease: "power3.inOut",
          },
          exit + 0.1,
        );

      return () => {
        html.style.overflow = "";
        if (hasHero) window.history.scrollRestoration = previousRestoration;
      };
    },
    { scope: root },
  );

  if (!visible) return null;

  const hidden = { visibility: "hidden" };
  const glyph = (d, className, key) => (
    <g key={key} data-pop style={hidden}>
      <path transform="scale(.25)" d={d} className={className} fillRule="evenodd" />
    </g>
  );

  // suppressHydrationWarning (here, on the mobile menu and on the scroll dock):
  // some browser extensions add inline styles to fixed elements before React
  // hydrates. None of these render a style prop, so the difference is harmless.
  return (
    <div
      ref={root}
      data-site-loader
      suppressHydrationWarning
      role="status"
      aria-label={copy("Loading Wado Tax")}
      className="fixed inset-0 z-9999 grid place-items-center overflow-hidden bg-background-alt"
    >
      {/* Brush stroke that sweeps the loader away */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          data-bg
          d="M-300 200C200 -100 700 1100 1100 500S1500 -200 1900 300"
          fill="none"
          className="stroke-background-alt"
          strokeWidth={2600}
          strokeLinecap="round"
        />
      </svg>

      <div data-logo className="relative z-10 w-[min(46vw,250px)]">
        <svg
          viewBox="0 14 656 700"
          className="block h-auto w-full overflow-visible"
          aria-hidden="true"
        >
          <rect
            data-tile
            x={LOGO.tile.x}
            y={LOGO.tile.y}
            width={LOGO.tile.width}
            height={LOGO.tile.height}
            className="fill-primary"
            style={hidden}
          />

          {LOGO.ge.map((d, i) => glyph(d, "fill-background-secondary", `ge${i}`))}

          <g data-wfill style={{ opacity: 0 }}>
            <path
              transform="scale(.25)"
              d={LOGO.W}
              className="fill-background-secondary"
              fillRule="evenodd"
            />
          </g>

          {LOGO.word.map((d, i) => glyph(d, "fill-primary", `w${i}`))}
          {LOGO.services.map((d, i) => glyph(d, "fill-primary", `s${i}`))}

          <path
            data-ink
            d={W_STROKE}
            fill="none"
            className="stroke-primary"
            strokeWidth={11}
            strokeLinejoin="round"
            strokeLinecap="round"
            style={{ opacity: 0 }}
          />
          <path
            data-ribbon
            d={RIBBON}
            fill="none"
            className="stroke-primary"
            strokeWidth={0}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path data-ribbon-entry d={RIBBON_ENTRY} fill="none" stroke="none" />

          <g data-pop style={hidden}>
            <rect x={243} y={648} width={170} height={56} rx={28} className="fill-primary" />
            {/* Yellow on navy: yellow text on the light loader background fails contrast. */}
            <text
              ref={yearText}
              x={328}
              y={687}
              textAnchor="middle"
              className="fill-accent font-sans font-medium"
              fontSize={32}
              letterSpacing={4}
            >
              {year}
            </text>
          </g>
        </svg>
        {logoReady && <Decor slot="intro.logo" />}
      </div>
    </div>
  );
}
