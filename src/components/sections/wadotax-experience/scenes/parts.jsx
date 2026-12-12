import s from "./Scenes.module.css";

/** Simple 24 × 24 line icons, drawn for this section. */
export const ICONS = {
  chat: "M4 5h16v11H9l-5 4z M8 9h8 M8 12h5",
  fuel: "M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16 M4 21h12 M5 10h10 M15 8h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V9l-3-3",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4",
  wrench: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z",
  car: "M3 17v-4l2-6h14l2 6v4z M3 13h18 M7 17v3 M17 17v3 M7 15h.01 M17 15h.01",
  pencil: "M4 20h4L19 9l-4-4L4 16z M13 7l4 4",
  lock: "M6 11h12v10H6z M9 11V8a3 3 0 0 1 6 0v3 M12 15v2",
  child: "M12 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M6 21v-3a6 6 0 0 1 12 0v3 M9 21v-3 M15 21v-3",
  percent: "M19 5L5 19 M7 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  briefcase: "M3 7h18v13H3z M8 7V4h8v3 M3 13h18",
  cap: "M2 9l10-5 10 5-10 5z M6 11v5c3 2 9 2 12 0v-5 M22 9v5",
  doc: "M6 3h9l4 4v14H6z M14 3v5h5 M9 13h7 M9 17h5",
  send: "M4 12l16-8-6 16-3-6z M11 14l9-10",
  card: "M3 6h18v12H3z M3 10h18 M7 15h4",
};

export function Icon({ name, x, y, size = 24, className = s.iconLine }) {
  return (
    <path
      d={ICONS[name]}
      transform={`translate(${x} ${y}) scale(${size / 24})`}
      className={className}
      vectorEffect="non-scaling-stroke"
    />
  );
}

/** White card with a navy hairline and a soft navy shadow. */
export function Card({ x, y, w, h, r = 16, className = s.card, shadow = true, ...rest }) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={r}
      className={className}
      filter={shadow ? "url(#wtx-soft)" : undefined}
      {...rest}
    />
  );
}

/** Yellow badge with a navy tick: the site's completion mark. */
export function Check({ cx, cy, r = 12, ...rest }) {
  const k = r / 12;
  return (
    <g {...rest}>
      <circle cx={cx} cy={cy} r={r} className={s.yellow} />
      <path
        d={`M${cx - 5 * k} ${cy} l${3.5 * k} ${3.5 * k} l${7 * k} ${-7 * k}`}
        className={s.tick}
      />
    </g>
  );
}

/** Placeholder text lines. */
export function Lines({ x, y, widths, gap = 11, h = 5 }) {
  return widths.map((w, i) => (
    <rect key={i} x={x} y={y + i * gap} width={w} height={h} rx={h / 2} className={s.faint} />
  ));
}

/** Shared filter definitions. Rendered once per page by the stage. */
export function SceneDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" className={s.defs}>
      <defs>
        <filter id="wtx-soft" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" className={s.shadowColor} />
        </filter>
      </defs>
    </svg>
  );
}

/** Decorative dashed orbit behind each scene. */
export function Orbit({ cx = 320, cy = 230 }) {
  return (
    <g data-depth="0.4">
      <circle cx={cx} cy={cy} r="176" className={s.orbit} />
      <circle cx={cx} cy={cy} r="212" className={s.orbitDash} />
    </g>
  );
}
