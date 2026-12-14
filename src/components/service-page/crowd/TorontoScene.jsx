import { Decor } from "@/components/seasonal/Seasonal";
import styles from "./Crowd.module.css";

/**
 * Original hand-drawn style Toronto street for the Personal tax hero, in the
 * brand's navy line, white and yellow. Landmarks are simplified outlines:
 * CN Tower, Rogers Centre dome, bank towers, New City Hall with the TORONTO
 * sign, the Gooderham (Flatiron) building, Victorian row houses, shops and a
 * streetcar, plus a WadoTax billboard and the Canadian flag. viewBox 2040 x 600:
 * buildings stand on y = 500, the road runs to 540 and the sidewalk (where
 * the crowd walks) fills the rest. The left 1000 units stay low (tops at
 * 400 or below) so the hero copy sits in open sky.
 */

const BASE = 500;
const WIDTH = 2040;
// Official flag red: the one colour outside the brand palette, for the real flag.
const FLAG_RED = "#D52B1E";
const MAPLE_LEAF =
  "m4890 4430-45-863a95 95 0 0 1 111-98l859 151-116-320a65 65 0 0 1 20-73l941-762-212-99a65 65 0 0 1-34-79l186-572-542 115a65 65 0 0 1-73-38l-105-247-423 454a65 65 0 0 1-111-57l204-1052-327 189a65 65 0 0 1-91-27l-332-652-332 652a65 65 0 0 1-91 27l-327-189 204 1052a65 65 0 0 1-111 57l-423-454-105 247a65 65 0 0 1-73 38l-542-115 186 572a65 65 0 0 1-34 79l-212 99 941 762a65 65 0 0 1 20 73l-116 320 859-151a95 95 0 0 1 111 98l-45 863z";

/** The flag of Canada, 2:1, with its top-left corner at (x, y). */
function CanadaFlag({ x, y, w }) {
  const s = w / 9600;
  return (
    <g>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <rect width={9600} height={4800} fill="#FFFFFF" />
        <rect width={2400} height={4800} fill={FLAG_RED} />
        <rect x={7200} width={2400} height={4800} fill={FLAG_RED} />
        <path d={MAPLE_LEAF} fill={FLAG_RED} />
      </g>
      <rect x={x} y={y} width={w} height={w / 2} className={styles.outline} />
    </g>
  );
}

function RowHouse({ x, fill }) {
  return (
    <g>
      <path d={`M${x} 500V428l31 -26l31 26v72z`} className={fill} />
      <path d={`M${x + 12} 436h38v24h-38z`} className={styles.paper} />
      <path d={`M${x + 31} 436v24M${x + 12} 448h38`} className={styles.detail} />
      <rect x={x + 20} y={470} width={18} height={30} className={styles.navyFill} />
      <circle cx={x + 31} cy={418} r={5} className={styles.paper} />
    </g>
  );
}

function Windows({ x, y, w, h, cols, rows, className = styles.win }) {
  const cw = w / cols;
  const rh = h / rows;
  const out = [];
  for (let c = 0; c < cols; c += 1) {
    for (let r = 0; r < rows; r += 1) {
      out.push(
        <rect
          key={`${c}-${r}`}
          x={x + c * cw + cw * 0.22}
          y={y + r * rh + rh * 0.2}
          width={cw * 0.56}
          height={rh * 0.6}
          className={className}
        />,
      );
    }
  }
  return out;
}

function Tower({ x, w, top, cols, fill = styles.back, stripes }) {
  return (
    <g>
      <rect x={x} y={top} width={w} height={BASE - top} className={fill} />
      {stripes
        ? Array.from({ length: cols - 1 }, (_, i) => (
            <path
              key={i}
              d={`M${x + ((i + 1) * w) / cols} ${top + 8}V${BASE}`}
              className={styles.backLine}
            />
          ))
        : null}
      {stripes
        ? Array.from({ length: Math.floor((BASE - top) / 26) }, (_, i) => (
            <path key={`h${i}`} d={`M${x} ${top + 18 + i * 26}h${w}`} className={styles.backLine} />
          ))
        : null}
    </g>
  );
}

function Tree({ x, y = BASE, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0V-44M0 -24l-10 -10M0 -30l9 -9" className={styles.trunk} />
      <path
        d="M-30 -48q-8 -22 12 -30q4 -22 26 -18q20 -10 30 10q18 6 10 26q4 18 -16 22q-10 12 -28 4q-16 8 -26 -4q-14 -2 -8 -10z"
        className={styles.leaves}
      />
      <path d="M-14 -62q6 4 12 0M8 -76q4 6 10 4M14 -52q6 2 8 -4" className={styles.detail} />
    </g>
  );
}

function Lamp({ x }) {
  return (
    <g>
      <path d={`M${x} ${BASE + 4}V${BASE - 86}q0 -10 12 -10`} className={styles.pole} />
      <path d={`M${x + 8} ${BASE - 98}h16l-3 8h-10z`} className={styles.lampHead} />
    </g>
  );
}

function Awning({ x, w, y }) {
  const n = Math.round(w / 14);
  const sw = w / n;
  return (
    <g>
      <rect x={x} y={y} width={w} height={14} className={styles.paper} />
      {Array.from({ length: n }, (_, i) =>
        i % 2 ? null : (
          <rect key={i} x={x + i * sw} y={y} width={sw} height={14} className={styles.yel} />
        ),
      )}
      <path
        d={`M${x} ${y + 14}${Array.from({ length: n }, () => `q${sw / 2} 8 ${sw} 0`).join("")}`}
        className={styles.paper}
      />
    </g>
  );
}

function Streetcar() {
  return (
    <g data-streetcar>
      <path d="M40 0V-10M24 -10h32l-8 -8h-16z" className={styles.pole} />
      <path d="M0 6q0 -10 10 -12h214q26 2 30 30v28q0 6 -6 6H6q-6 0 -6 -6z" className={styles.car} />
      <path d="M0 40h254" className={styles.carStripe} />
      {[14, 58, 102, 146, 190].map((x) => (
        <rect key={x} x={x} y={6} width={36} height={22} rx={3} className={styles.carWin} />
      ))}
      <path d="M232 6h10q8 2 10 22h-20z" className={styles.carWin} />
      <rect x={96} y={30} width={22} height={30} className={styles.carDoor} />
      {[34, 70, 186, 222].map((x) => (
        <circle key={x} cx={x} cy={64} r={7} className={styles.wheel} />
      ))}
    </g>
  );
}

export default function TorontoScene() {
  return (
    <svg
      className={styles.city}
      viewBox={`0 0 ${WIDTH} 600`}
      preserveAspectRatio="xMaxYMax slice"
      aria-hidden="true"
    >
      {/* New left end, all low: café, row houses, a small park */}
      <g>
        <path d="M14 412h162v-10h-162z" className={styles.paper} />
        <rect x={20} y={412} width={150} height={88} className={styles.paper} />
        <Windows x={30} y={420} w={130} h={32} cols={4} rows={1} />
        <Awning x={24} w={142} y={458} />
        <rect x={82} y={474} width={26} height={26} className={styles.navyFill} />
        <circle cx={146} cy={486} r={9} className={styles.yel} />
        <Tree x={204} s={0.85} />
        {[240, 302, 364].map((x, i) => (
          <RowHouse key={x} x={x} fill={i === 2 ? styles.yelSoft : styles.paper} />
        ))}
        <path d="M444 500v-12h52v12M440 488h60M446 478h48" className={styles.detail} />
        <g className={styles.detail}>
          <circle cx={520} cy={488} r={11} />
          <circle cx={556} cy={488} r={11} />
          <path d="M520 488l12 -16h16l8 16M532 472l-4 -6M548 472l2 -6h6M538 488l10 -16" />
        </g>
        <Tree x={588} s={0.95} />
      </g>

      <g transform="translate(600 0)">
        {/* Sky: clouds and birds */}
        <g className={styles.sky}>
          <path d="M870 92q4 -22 28 -18q10 -18 32 -8q22 -6 24 16q16 4 8 14H874q-12 0 -4 -4z" />
          <path d="M1296 60q4 -16 22 -12q8 -14 24 -6q18 -2 18 12q12 4 4 10h-64q-8 0 -4 -4z" />
          <path d="M1080 120q6 -6 12 0q6 -6 12 0M1112 104q5 -5 10 0q5 -5 10 0M760 150q5 -5 10 0q5 -5 10 0" />
        </g>

        {/* Back layer: downtown towers */}
        <Tower x={770} w={58} top={250} cols={4} stripes />
        <Tower x={836} w={70} top={120} cols={5} fill={styles.backNavy} />
        <Tower x={914} w={80} top={70} cols={6} stripes />
        <Decor slot="personal.roof" />
        <Tower x={1002} w={56} top={150} cols={4} stripes />
        <Tower x={1066} w={64} top={190} cols={4} fill={styles.backGold} stripes />
        <Tower x={1310} w={52} top={170} cols={4} stripes />
        <Tower x={1370} w={60} top={230} cols={4} stripes />

        {/* CN Tower */}
        <g>
          <path d="M1186 500L1194 206h12l8 294z" className={styles.paper} />
          <path d="M1200 206V500" className={styles.detail} />
          <path
            d="M1168 206q0 -26 32 -26q32 0 32 26q0 8 -32 8q-32 0 -32 -8z"
            className={styles.paper}
          />
          <path d="M1172 196h56" className={styles.yelLine} />
          <path d="M1194 180l2 -78h8l2 78z" className={styles.paper} />
          <rect x={1190} y={92} width={20} height={14} rx={6} className={styles.paper} />
          <path d="M1200 92V10" className={styles.antenna} />
        </g>

        {/* Rogers Centre dome */}
        <g>
          <path d="M1228 500q0 -78 100 -78q100 0 100 78z" className={styles.paper} />
          <path
            d="M1252 500q4 -56 76 -60M1290 500q0 -50 38 -60M1328 440V500M1366 500q0 -50 -38 -60M1404 500q-4 -56 -76 -60"
            className={styles.detail}
          />
          <path d="M1228 486h200" className={styles.detail} />
        </g>

        {/* Mid layer, right: shops and offices */}
        <g>
          <rect x={760} y={392} width={96} height={108} className={styles.paper} />
          <Windows x={768} y={402} w={80} h={56} cols={4} rows={2} />
          <Awning x={764} w={88} y={466} />
          <rect x={856} y={360} width={84} height={140} className={styles.paper} />
          <path d="M852 360h92l-8 -14h-76z" className={styles.paper} />
          <Windows x={864} y={372} w={68} h={86} cols={3} rows={3} />
          <rect x={884} y={466} width={28} height={34} className={styles.navyFill} />
          {/* WadoTax rooftop billboard (original logo file, unaltered) */}
          <path d="M872 346v-16M924 346v-16" className={styles.pole} />
          <rect x={852} y={244} width={92} height={88} className={styles.board} />
          <image
            href="/brand/wadotax-logo.svg"
            x={858}
            y={250}
            width={80}
            height={76}
            preserveAspectRatio="xMidYMid meet"
          />
          <rect x={940} y={404} width={110} height={96} className={styles.paper} />
          <Windows x={948} y={414} w={94} h={44} cols={5} rows={2} />
          <Awning x={944} w={102} y={466} />
          <rect x={1050} y={380} width={74} height={120} className={styles.paper} />
          <path d="M1050 380l37 -22l37 22" className={styles.paper} />
          <Windows x={1058} y={392} w={58} h={66} cols={2} rows={3} />
          <rect x={1074} y={466} width={26} height={34} className={styles.yel} />
        </g>

        {/* Mid layer, left: row houses, New City Hall, Flatiron */}
        <g>
          {[0, 62, 124].map((x, i) => (
            <RowHouse key={x} x={x} fill={i === 1 ? styles.yelSoft : styles.paper} />
          ))}
          <Tree x={214} s={0.9} />

          {/* New City Hall: two curved towers around the council chamber */}
          <g transform="translate(0 18)">
            <path d="M276 500V396q40 -26 72 -16V500z" className={styles.paper} />
            <path d="M290 404v96M304 398v102M318 392v108M332 388v112" className={styles.detail} />
            <path d="M510 500V410q-36 -22 -66 -12V500z" className={styles.paper} />
            <path d="M496 414v86M482 408v92M468 402v98M454 400v100" className={styles.detail} />
            <path d="M352 470q44 -40 88 0z" className={styles.paper} />
          </g>
          <rect x={260} y={470} width={270} height={30} className={styles.paper} />
          <path d="M260 484h270" className={styles.detail} />

          {/* Flag pole */}
          <path d="M560 500V346" className={styles.pole} />
          <CanadaFlag x={562} y={348} w={60} />

          {/* Gooderham (Flatiron) building */}
          <path d="M618 500V386l26 -16h60l10 16V500z" className={styles.paper} />
          <path d="M618 386h96M644 370v130" className={styles.detail} />
          <Windows x={622} y={394} w={20} h={74} cols={1} rows={4} />
          <Windows x={648} y={394} w={62} h={74} cols={3} rows={4} />
          <Tree x={736} s={0.8} />
        </g>

        {/* TORONTO sign on the square */}
        <rect x={316} y={462} width={158} height={38} rx={4} className={styles.paper} />
        <text x={395} y={498} textAnchor="middle" className={styles.sign}>
          TORONTO
        </text>
      </g>

      {/* Road with streetcar tracks, then the sidewalk */}
      <rect x={0} y={BASE} width={WIDTH} height={40} className={styles.road} />
      <path d={`M0 520h${WIDTH}M0 528h${WIDTH}`} className={styles.track} />
      <g transform="translate(1580 460)">
        <Streetcar />
      </g>
      {[300, 710, 1290, 1750].map((x) => (
        <Lamp key={x} x={x} />
      ))}
      <rect x={0} y={540} width={WIDTH} height={60} className={styles.sidewalk} />
      <path d={`M0 540h${WIDTH}`} className={styles.curb} />
    </svg>
  );
}
