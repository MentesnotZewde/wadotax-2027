import { CAST, CSS_PALETTE, personSvg } from "../crowd/people";
import city from "../crowd/Crowd.module.css";
import styles from "./DriveHero.module.css";

/*
 * Opening scene of the DriveTax hero (owner request 2026-12-11): a driver walks
 * to a parked yellow taxi, opens the door and gets in; the view then zooms
 * through the windshield into the dashboard scene. The driver is the short-
 * haired man in a navy jacket from the Personal tax hero's walking cast (holding
 * a phone here); the street is a calm Toronto corner in that hero's line style
 * (light towers, CN Tower, row houses, a café, a small WadoTax billboard). It
 * stays in the right column with soft fading edges, no frame. Hidden in the
 * server markup, so no-JS and reduced motion keep the finished record.
 */

/* Street level: the road runs from y = 380 to 420, then the sidewalk. */
const ROAD = 380;
/* The taxi is drawn in the What-we-handle graphic's units, then scaled. */
const CAR = "translate(250 282.5) scale(1.25) translate(-202 -327)";
const DOOR = [297, 352];
const DRIVER = { ...CAST.find((p) => p.id === "parent"), item: "phone" };
const WALK_FRAMES = 8;
/* The cast's sprite is 280 x 500 with the feet at (140, 480). */
const SPRITE_FIT = "translate(-53 -182) scale(0.38)";

function Checker({ inDoor }) {
  const squares = [];
  for (let i = 0; i < 23; i += 1) {
    const x = 204 + i * 8;
    const door = x >= DOOR[0] && x + 8 <= DOOR[1] + 4;
    if (door !== inDoor) continue;
    squares.push(
      <rect key={i} x={x} y={i % 2 ? 396 : 392} width="8" height="4" className={styles.navy} />,
    );
  }
  return squares;
}

function Taxi() {
  const wheels = [236, 352];
  return (
    <g transform={CAR} data-dh-car>
      {/* Roof sign */}
      <path d="M287 346V341M307 346V341" className={styles.carInk} />
      <rect x="276" y="327" width="42" height="15" rx="3" className={styles.carYellow} />
      <text x="297" y="338.5" className={styles.signText} textAnchor="middle">
        TAXI
      </text>
      {/* Body and rear window */}
      <path
        d="M202 404V390Q202 379 214 376L240 371L262 352Q268 346 278 346H320Q330 346 337 353L355 370L374 374Q386 377 386 390V404Q386 410 380 410H208Q202 410 202 404Z"
        className={styles.carYellow}
      />
      <path d="M248 370L265 355Q269 351 276 351H294V370Z" className={styles.glass} />
      <Checker inDoor={false} />
      <path d="M268 382H278" className={styles.carInk} />
      <rect x="378" y="380" width="8" height="6" rx="2" className={styles.carWhite} />
      <rect x="202" y="380" width="5" height="8" rx="1.5" className={styles.navy} />

      {/* Inside, seen when the door opens */}
      <path d="M298 351H319Q326 351 331 356L351 374V404H298Z" className={styles.deep} />

      {/* Front door: swings open from its front edge */}
      <g data-dh-door>
        <path d="M298 351H319Q326 351 331 356L351 374V404H298Z" className={styles.carYellow} />
        <path d="M301 354H318Q324 354 328 358L341 370H301Z" className={styles.glass} />
        <Checker inDoor />
        <path d="M316 382H326" className={styles.carInk} />
      </g>

      {/* The same driver, seated, seen through the window */}
      <g data-dh-seated>
        <path d="M308.5 370Q309.5 363.5 316 363.5Q322.5 363.5 323.5 370Z" className={styles.navy} />
        <circle cx="316" cy="359" r="4.6" className={styles.carWhite} />
        <path
          d="M311.4 358.4A4.6 4.6 0 0 1 320.6 358.4Q316 355.8 311.4 358.4Z"
          className={styles.navy}
        />
      </g>

      {wheels.map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="410" r="19" className={styles.navy} />
          <circle cx={cx} cy="410" r="13" className={styles.carWhite} />
          <circle cx={cx} cy="410" r="4" className={styles.navy} />
        </g>
      ))}
    </g>
  );
}

/* The walking driver: eight stride frames of the cast sprite, one shown at a time. */
function Driver() {
  return (
    <g data-dh-driver>
      {Array.from({ length: WALK_FRAMES }, (_, f) => (
        <g
          key={f}
          transform={SPRITE_FIT}
          data-dh-frame={f}
          style={f ? { visibility: "hidden" } : undefined}
          dangerouslySetInnerHTML={{ __html: personSvg(DRIVER, f / WALK_FRAMES, CSS_PALETTE) }}
        />
      ))}
    </g>
  );
}

/* City pieces in the Personal hero's units: buildings stand on y = 500. */
const BASE = 500;

function Windows({ x, y, w, h, cols, rows }) {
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
          className={city.win}
        />,
      );
    }
  }
  return out;
}

function Tower({ x, w, top, cols }) {
  return (
    <g>
      <rect x={x} y={top} width={w} height={BASE - top} className={city.back} />
      {Array.from({ length: cols - 1 }, (_, i) => (
        <path
          key={i}
          d={`M${x + ((i + 1) * w) / cols} ${top + 8}V${BASE}`}
          className={city.backLine}
        />
      ))}
      {Array.from({ length: Math.floor((BASE - top) / 26) }, (_, i) => (
        <path key={`h${i}`} d={`M${x} ${top + 18 + i * 26}h${w}`} className={city.backLine} />
      ))}
    </g>
  );
}

function RowHouse({ x, fill }) {
  return (
    <g>
      <path d={`M${x} 500V428l31 -26l31 26v72z`} className={fill} />
      <path d={`M${x + 12} 436h38v24h-38z`} className={city.paper} />
      <path d={`M${x + 31} 436v24M${x + 12} 448h38`} className={city.detail} />
      <rect x={x + 20} y={470} width={18} height={30} className={city.navyFill} />
      <circle cx={x + 31} cy={418} r={5} className={city.paper} />
    </g>
  );
}

function Tree({ x, s = 1 }) {
  return (
    <g transform={`translate(${x} ${BASE}) scale(${s})`}>
      <path d="M0 0V-44M0 -24l-10 -10M0 -30l9 -9" className={city.trunk} />
      <path
        d="M-30 -48q-8 -22 12 -30q4 -22 26 -18q20 -10 30 10q18 6 10 26q4 18 -16 22q-10 12 -28 4q-16 8 -26 -4q-14 -2 -8 -10z"
        className={city.leaves}
      />
      <path d="M-14 -62q6 4 12 0M8 -76q4 6 10 4M14 -52q6 2 8 -4" className={city.detail} />
    </g>
  );
}

function Awning({ x, w, y }) {
  const n = Math.round(w / 14);
  const sw = w / n;
  return (
    <g>
      <rect x={x} y={y} width={w} height={14} className={city.paper} />
      {Array.from({ length: n }, (_, i) =>
        i % 2 ? null : (
          <rect key={i} x={x + i * sw} y={y} width={sw} height={14} className={city.yel} />
        ),
      )}
      <path
        d={`M${x} ${y + 14}${Array.from({ length: n }, () => `q${sw / 2} 8 ${sw} 0`).join("")}`}
        className={city.paper}
      />
    </g>
  );
}

/* The skyline is drawn 700 wide and scaled to the 560 column, base on the road. */
function Skyline() {
  return (
    <g transform={`translate(0 ${ROAD - BASE * 0.8}) scale(0.8)`}>
      <g className={city.sky}>
        <path d="M470 130q4 -22 28 -18q10 -18 32 -8q22 -6 24 16q16 4 8 14H474q-12 0 -4 -4z" />
        <path d="M70 190q4 -16 22 -12q8 -14 24 -6q18 -2 18 12q12 4 4 10h-64q-8 0 -4 -4z" />
        <path d="M330 150q5 -5 10 0q5 -5 10 0M358 136q4 -4 8 0q4 -4 8 0" />
      </g>

      <Tower x={36} w={60} top={300} cols={4} />
      <Tower x={262} w={64} top={240} cols={4} />
      <Tower x={334} w={70} top={180} cols={5} />
      <Tower x={412} w={58} top={270} cols={4} />
      <Tower x={590} w={62} top={230} cols={4} />

      {/* CN Tower */}
      <g transform="translate(-1020 0)">
        <path d="M1186 500L1194 206h12l8 294z" className={city.paper} />
        <path d="M1200 206V500" className={city.detail} />
        <path
          d="M1168 206q0 -26 32 -26q32 0 32 26q0 8 -32 8q-32 0 -32 -8z"
          className={city.paper}
        />
        <path d="M1172 196h56" className={city.yelLine} />
        <path d="M1194 180l2 -78h8l2 78z" className={city.paper} />
        <rect x={1190} y={92} width={20} height={14} rx={6} className={city.paper} />
        <path d="M1200 92V10" className={city.antenna} />
      </g>

      {/* Office with a small WadoTax billboard (original logo file, unaltered) */}
      <rect x={486} y={360} width={92} height={140} className={city.paper} />
      <Windows x={494} y={372} w={76} h={84} cols={3} rows={3} />
      <path d="M512 360v-14M552 360v-14" className={city.pole} />
      <rect x={496} y={274} width={72} height={72} className={city.board} />
      <image
        href="/brand/wadotax-logo.svg"
        x={502}
        y={280}
        width={60}
        height={60}
        preserveAspectRatio="xMidYMid meet"
      />

      {/* Row houses, a tree and a café */}
      <RowHouse x={30} fill={city.paper} />
      <RowHouse x={92} fill={city.yelSoft} />
      <Tree x={186} s={0.9} />
      <rect x={590} y={404} width={110} height={96} className={city.paper} />
      <Windows x={598} y={414} w={94} h={34} cols={4} rows={1} />
      <Awning x={594} w={102} y={458} />
      <rect x={630} y={474} width={26} height={26} className={city.navyFill} />
    </g>
  );
}

export default function DriveStreet() {
  return (
    <g data-dh-street style={{ opacity: 0 }}>
      {/* No frame: the street stays in this column and fades out at its sides. */}
      <defs>
        <clipPath id="dh-street-clip">
          <rect x="0" y="-60" width="560" height="536" />
        </clipPath>
        <linearGradient id="dh-street-fade-g" gradientUnits="userSpaceOnUse" x1="0" x2="560">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.12" stopColor="#fff" />
          <stop offset="0.88" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="dh-street-fade" maskUnits="userSpaceOnUse" x="0" y="-60" width="560" height="536">
          <rect x="0" y="-60" width="560" height="536" fill="url(#dh-street-fade-g)" />
        </mask>
      </defs>
      <g clipPath="url(#dh-street-clip)" mask="url(#dh-street-fade)">
        <g data-dh-world>
          <Skyline />
          {/* Road and sidewalk, as on the Personal page */}
          <rect x="-20" y={ROAD} width="600" height="40" className={city.road} />
          <path d={`M-20 ${ROAD + 20}H580`} className={styles.laneLine} />
          <rect x="-20" y={ROAD + 40} width="600" height="60" className={city.sidewalk} />
          <path d={`M-20 ${ROAD + 40}H580`} className={city.curb} />
          <Taxi />
          <g transform="translate(306 458)">
            <Driver />
          </g>
        </g>
      </g>
    </g>
  );
}
