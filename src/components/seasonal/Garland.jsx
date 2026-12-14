"use client";

import { artwork } from "./themes.mjs";
import styles from "./garland.module.css";

// Original pine garland drawn in the About video fan's own coordinates, so it
// rests on the card arc at every size. Desktop: the fan's 1200 × 490 space;
// phones: the 1.45 aspect fan. Hooks sit above the cards; swags sag between.
const LAYOUTS = {
  desktop: {
    w: 1200,
    h: 490,
    hooks: [
      [40, -58],
      [330, 6],
      [600, 30],
      [870, 6],
      [1160, -58],
    ],
    // Ornaments hang from the garland: the outer two from the end bows,
    // clear of the outer cards; the inner two from points on the outer
    // swags, their threads behind the cards. `at`: a hook index or
    // [swag, t]. `top`: the ornament's top edge, in fan units.
    hangers: [
      { at: 0, top: 172, art: "bauble-gold", size: 48, time: 3.1, delay: -0.6 },
      { at: [0, 0.32], top: 404, art: "bauble", size: 46, time: 3.8, delay: -1.4 },
      { at: [3, 0.7], top: 384, art: "bauble-gold", size: 44, time: 3.5, delay: -2.3 },
      { at: 4, top: 196, art: "bauble-navy", size: 50, time: 3.3, delay: -0.2 },
    ],
    // Shallower outer swags keep the outer photos clear.
    sag: [30, 46, 46, 30],
    needle: 12,
    rope: 9,
    bulbGap: 54,
    bow: 1,
  },
  phone: {
    w: 580,
    h: 400,
    hooks: [
      [14, -4],
      [158, 26],
      [290, 40],
      [422, 26],
      [566, -4],
    ],
    sag: [24, 28, 28, 24],
    hangers: [
      { at: 0, top: 30, art: "bauble-gold", size: 30, time: 2.9, delay: -0.6 },
      { at: 4, top: 36, art: "bauble-navy", size: 30, time: 3.2, delay: -1.5 },
    ],
    needle: 8,
    rope: 6,
    bulbGap: 38,
    bow: 0.62,
  },
};
const BULBS = ["#ffcc00", "#e32126", "#ffffff", "#ffcc00", "#e32126"];

// Deterministic noise keeps server and client markup identical.
const noise = (i) => {
  const x = Math.sin(i * 12.9898 + 4.1) * 43758.5453;
  return x - Math.floor(x);
};
const fixed = (n) => Math.round(n * 10) / 10;

function swags({ hooks, sag }, drop = 0) {
  return hooks.slice(1).map((b, i) => {
    const a = hooks[i];
    const c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 2 * (sag[i] + drop)];
    const at = (t) => [
      (1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0],
      (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1],
    ];
    const tangent = (t) => {
      const x = 2 * (1 - t) * (c[0] - a[0]) + 2 * t * (b[0] - c[0]);
      const y = 2 * (1 - t) * (c[1] - a[1]) + 2 * t * (b[1] - c[1]);
      const l = Math.hypot(x, y) || 1;
      return [x / l, y / l];
    };
    return { a: [a[0], a[1] + drop], b: [b[0], b[1] + drop], c, at, tangent };
  });
}

function needles(layout) {
  const layers = ["", "", ""];
  let seed = 0;
  for (const s of swags(layout)) {
    const length = Math.hypot(s.b[0] - s.a[0], s.b[1] - s.a[1]) + Math.max(...layout.sag);
    const steps = Math.round(length / 3.2);
    for (let k = 0; k <= steps; k++) {
      const [x, y] = s.at(k / steps);
      const [tx, ty] = s.tangent(k / steps);
      for (const side of [-1, 1]) {
        seed++;
        const angle = side * (0.75 + noise(seed) * 0.6) + (noise(seed + 99) - 0.5) * 0.3;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const len = layout.needle * (0.65 + noise(seed + 7) * 0.6);
        const dx = (tx * cos - ty * sin) * len;
        const dy = (tx * sin + ty * cos) * len;
        const ox = (noise(seed + 3) - 0.5) * 3;
        const oy = (noise(seed + 5) - 0.5) * 3;
        const layer = noise(seed + 11) < 0.12 ? 2 : seed % 2;
        layers[layer] += `M${fixed(x + ox)} ${fixed(y + oy)}l${fixed(dx)} ${fixed(dy)}`;
      }
    }
  }
  return layers;
}

function bulbs(layout) {
  const list = [];
  for (const s of swags(layout, layout.rope * 0.6)) {
    const length = Math.hypot(s.b[0] - s.a[0], s.b[1] - s.a[1]) + Math.max(...layout.sag);
    const count = Math.max(2, Math.round(length / layout.bulbGap));
    for (let k = 1; k < count; k++) {
      const [x, y] = s.at(k / count);
      const [tx, ty] = s.tangent(k / count);
      list.push({ x, y, angle: (Math.atan2(ty, tx) * 180) / Math.PI });
    }
  }
  return list;
}

function Bow({ x, y, scale }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} className={styles.bow}>
      <path d="M-3 4-12 30-4 27 0 34 3 6ZM3 4l9 26-8-3-4 7-3-28Z" fill="#c9182a" />
      <path
        d="M-2 0C-12-14-30-12-26 0-23 9-10 6-2 2ZM2 0C12-14 30-12 26 0 23 9 10 6 2 2Z"
        fill="#e32126"
      />
      <path d="M-17-3q5-6 11 0M17-3q-5-6-11 0" fill="none" stroke="#9b1124" strokeWidth="1.6" />
      <rect x="-6" y="-5" width="12" height="11" rx="4" fill="#e32126" />
      <path d="M-20-4q3-4 8-4" fill="none" stroke="#fff" strokeWidth="2.2" opacity=".7" />
      <circle cx="-14" cy="12" r="4.4" fill="#e32126" />
      <circle cx="-8" cy="16" r="4" fill="#c9182a" />
      <circle cx="13" cy="13" r="4.2" fill="#e32126" />
    </g>
  );
}

// Threads and ornaments, drawn on a layer behind the cards. The garland
// layer in front covers the top of each thread, so it hangs from the pine.
function Hangers({ layout }) {
  const all = swags(layout);
  return layout.hangers.map(({ at, top, art, size, time, delay }) => {
    const [x, y] = typeof at === "number" ? layout.hooks[at] : all[at[0]].at(at[1]);
    const left = fixed(x - size / 2);
    return (
      <g
        key={art + x}
        className={styles.hanger}
        style={{
          transformOrigin: `${fixed(x)}px ${fixed(y)}px`,
          animationDuration: `calc(${time}s / var(--speed, 1))`,
          animationDelay: `${delay}s`,
        }}
      >
        <path d={`M${fixed(x)} ${fixed(y)}V${top + 2}`} className={styles.thread} />
        <image
          href={"/seasonal/" + artwork[art].file}
          x={left}
          y={top}
          width={size}
          height={fixed((size * artwork[art].height) / artwork[art].width)}
        />
      </g>
    );
  });
}

export default function Garland({ phone, part = "garland" }) {
  const layout = LAYOUTS[phone ? "phone" : "desktop"];
  if (part === "hangers") {
    return (
      <svg
        className={styles.hangers}
        viewBox={`0 0 ${layout.w} ${layout.h}`}
        preserveAspectRatio="xMidYMid meet"
        width="100%"
        height="100%"
        overflow="visible"
        focusable="false"
      >
        <Hangers layout={layout} />
      </svg>
    );
  }
  const [dark, light, highlight] = needles(layout);
  const rope = swags(layout)
    .map((s, i) => (i ? "" : `M${s.a[0]} ${s.a[1]}`) + `Q${s.c[0]} ${s.c[1]} ${s.b[0]} ${s.b[1]}`)
    .join("");
  const wire = swags(layout, layout.rope * 0.6)
    .map((s, i) => (i ? "" : `M${s.a[0]} ${s.a[1]}`) + `Q${s.c[0]} ${s.c[1]} ${s.b[0]} ${s.b[1]}`)
    .join("");
  const r = phone ? 0.7 : 1;
  return (
    <svg
      className={styles.garland}
      viewBox={`0 0 ${layout.w} ${layout.h}`}
      preserveAspectRatio="xMidYMid meet"
      width="100%"
      height="100%"
      overflow="visible"
      focusable="false"
    >
      <path d={rope} stroke="#173f30" strokeWidth={layout.rope} fill="none" strokeLinecap="round" />
      <path d={dark} stroke="#1f5c43" strokeWidth={phone ? 1.6 : 2.2} strokeLinecap="round" />
      <path d={light} stroke="#2e7857" strokeWidth={phone ? 1.6 : 2.2} strokeLinecap="round" />
      <path d={highlight} stroke="#6fae86" strokeWidth={phone ? 1.2 : 1.6} strokeLinecap="round" />
      <path d={wire} stroke="#0c1b38" strokeWidth={phone ? 1 : 1.4} fill="none" opacity=".7" />
      {bulbs(layout).map(({ x, y, angle }, i) => (
        <g
          key={i}
          transform={`translate(${fixed(x)} ${fixed(y)}) rotate(${fixed(angle)}) scale(${r})`}
        >
          <circle
            className={styles.glow}
            cy="12"
            r="11"
            fill={BULBS[i % BULBS.length]}
            style={{ animationDelay: `${-((i * 0.83) % 2.4).toFixed(2)}s` }}
          />
          <rect x="-3" y="0" width="6" height="5" rx="1" fill="#0c1b38" />
          <ellipse
            cy="12"
            rx="4.6"
            ry="7.4"
            fill={BULBS[i % BULBS.length]}
            stroke="#0c1b38"
            strokeWidth="1.4"
          />
          <path d="M-1.6 8q-1 3 0 6" stroke="#fff" strokeWidth="1.4" fill="none" opacity=".8" />
        </g>
      ))}
      {layout.hooks.map(([x, y], i) => (
        <Bow key={i} x={x} y={y} scale={layout.bow * (i === 2 ? 1.12 : 0.92)} />
      ))}
    </svg>
  );
}
