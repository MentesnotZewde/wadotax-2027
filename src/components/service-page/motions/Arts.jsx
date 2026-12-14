import { useCopy } from "@/i18n/copy";
import s from "./Motion.module.css";

// Seven original illustrations (480 × 360). Markup holds each scene's final
// state, so reduced-motion and no-JS visitors see the complete picture; the
// timelines in ./timelines.js animate towards it.

const Tick = ({ cx, cy, r = 11, ...rest }) => (
  <g {...rest}>
    <circle cx={cx} cy={cy} r={r} className={s.yel} />
    <path
      d={`M${cx - r * 0.42} ${cy} l${r * 0.3} ${r * 0.32} l${r * 0.58} -${r * 0.62}`}
      className={s.tickPath}
    />
  </g>
);

const Lines = ({ x, y, w, rows = 3, gap = 14 }) =>
  Array.from({ length: rows }, (_, i) => (
    <rect
      key={i}
      x={x}
      y={y + i * gap}
      width={i === rows - 1 ? w * 0.6 : w}
      height={6}
      rx={3}
      className={s.soft}
    />
  ));

/* 1 · Personal tax: slips fly into the return, checks tick, it is confirmed. */
const SLIPS = [
  { title: "T4", sub: "Employment income", y: 64 },
  { title: "Receipts", sub: "Rent · Donations", y: 148 },
  { title: "Tuition", sub: "T2202 certificate", y: 232 },
];
const Slip = ({ slip, ...rest }) => (
  <g {...rest}>
    <rect x={24} y={slip.y} width={156} height={64} rx={10} className={s.paper} />
    <rect x={24} y={slip.y} width={8} height={64} rx={4} className={s.yel} />
    <text x={46} y={slip.y + 28} className={s.title}>
      {slip.title}
    </text>
    <text x={46} y={slip.y + 47} className={s.small}>
      {slip.sub}
    </text>
  </g>
);
export function PersonalArt() {
  const copy = useCopy();

  return (
    <>
      <g data-doc>
        <rect x={216} y={30} width={240} height={300} rx={16} className={s.paper} />
        <path d="M216 46a16 16 0 0 1 16-16h208a16 16 0 0 1 16 16v38H216z" className={s.navy} />
        <text x={236} y={64} className={s.titleLight}>
          T1
        </text>
        <text x={270} y={63} className={s.smallLight}>
          {copy("Income tax return")}
        </text>
        {[112, 158, 204, 250].map((y, i) => (
          <g key={y}>
            <Tick cx={246} cy={y + 6} data-check={i} />
            <Lines x={268} y={y} w={160} rows={2} />
          </g>
        ))}
        <rect x={240} y={296} width={190} height={10} rx={5} className={s.soft} />
        <rect x={240} y={296} width={190} height={10} rx={5} className={s.yel} data-progress />
      </g>
      {copy(SLIPS).map((slip, i) => (
        <Slip key={slip.title} slip={slip} data-slip={i} />
      ))}
      {copy(SLIPS).map((slip, i) => (
        <Slip key={`g-${slip.title}`} slip={slip} data-ghost={i} style={{ opacity: 0 }} />
      ))}
      <g data-stamp>
        <g transform="rotate(-10 372 262)">
          <rect x={300} y={240} width={144} height={44} rx={10} className={s.stamp} />
          <text x={372} y={268} textAnchor="middle" className={s.stampText}>
            {copy("Confirmed")}
          </text>
        </g>
      </g>
    </>
  );
}

/* 6 · CRA support: the letter is read closely and answered properly. */
const CRA_ITEMS = [
  ["CRA letters or", "audit notices"],
  ["Supporting documents"],
  ["Previous tax returns"],
];
export function CraArt() {
  const copy = useCopy();

  return (
    <>
      <rect x={30} y={196} width={196} height={128} rx={12} className={s.navy} />
      <g data-letter>
        <rect x={52} y={40} width={152} height={196} rx={10} className={s.paper} />
        <text x={70} y={72} className={s.title}>
          {copy("CRA")}
        </text>
        <text x={118} y={71} className={s.small}>
          {copy("Notice")}
        </text>
        {[92, 112, 132, 152, 172].map((y, i) => (
          <g key={y}>
            <rect
              x={66}
              y={y - 3}
              width={i === 4 ? 80 : 124}
              height={12}
              rx={3}
              className={s.highlight}
              data-hl={i}
            />
            <rect x={70} y={y} width={i === 4 ? 72 : 116} height={6} rx={3} className={s.soft} />
          </g>
        ))}
      </g>
      <path
        d="M30 220 L128 286 L226 220 V312 a12 12 0 0 1 -12 12 H42 a12 12 0 0 1 -12 -12 Z"
        className={s.envelope}
      />
      <g data-lens>
        <circle cx={186} cy={150} r={22} className={s.lens} />
        <path d="M202 166 L220 184" className={s.lensHandle} />
      </g>
      <g data-panel>
        <rect x={250} y={40} width={212} height={172} rx={14} className={s.paper} />
        {CRA_ITEMS.map((lines, i) => (
          <g key={lines[0]}>
            <Tick cx={274} cy={80 + i * 46} r={10} data-tick={i} />
            <text x={292} y={84 + i * 46 - (lines.length - 1) * 8} className={s.label}>
              {lines.map((line, j) => (
                <tspan key={line} x={292} dy={j ? 16 : 0}>
                  {copy(line)}
                </tspan>
              ))}
            </text>
          </g>
        ))}
      </g>
      <g data-reply>
        <rect x={250} y={240} width={212} height={60} rx={30} className={s.navy} />
        <path d="M278 270 h22 m-8 -8 l8 8 -8 8" className={s.arrowLight} />
        <text x={314} y={275} className={s.labelLight}>
          {copy("Proper Responses")}
        </text>
      </g>
    </>
  );
}

export const ARTS = {
  personal: PersonalArt,
  cra: CraArt,
};

export const ART_LABELS = {
  personal:
    "Animation: T4, receipt and tuition slips move into a T1 return, each line is checked and the return is confirmed.",
  cra: "Animation: a CRA notice comes out of its envelope, key lines are highlighted, documents are checked and a proper response goes out.",
};
