import { useCopy } from "@/i18n/copy";
import DriveDeskAnimator from "./DriveDeskAnimator";
import styles from "./DriveDesk.module.css";

/*
 * Original DriveTax graphic (owner request 2026-12-11): a yellow taxi drives a
 * city road while a card above steps through the six things the "What We
 * Handle for Drivers" list names, in the same order; the animator lights the
 * matching list row. Facts from canada.ca: only the business-use part of
 * vehicle costs is deductible (business km ÷ total km; CRA's own example is
 * 27,000 ÷ 30,000 km), the logbook records date, destination, purpose and km,
 * and records are kept six years. Every figure is a sample.
 */

/* The six panels share one card; titles follow the list. */
const TITLES = [
  "Platform income",
  "Mileage vs actual expenses",
  "Vehicle expenses",
  "Phone & data",
  "GST/HST",
  "CRA audit support",
];

/* Skyline: [x, width, height], repeated every 560 units so it can scroll. */
const BLOCKS = [
  [8, 46, 70],
  [60, 34, 104],
  [100, 58, 54],
  [166, 40, 122],
  [212, 64, 76],
  [284, 30, 96],
  [320, 54, 62],
  [382, 44, 112],
  [434, 62, 70],
  [502, 50, 92],
];
const TREES = [148, 300, 470];
const GROUND = 426;

function PanelTitle({ n }) {
  const copy = useCopy();

  return (
    <g>
      <rect x="52" y="88" width="34" height="22" rx="11" className={styles.yellowPanel} />
      <text x="69" y="103" className={styles.num} textAnchor="middle">
        {String(n + 1).padStart(2, "0")}
      </text>
      <text x="98" y="104" className={styles.label}>
        {copy(TITLES[n])}
      </text>
    </g>
  );
}

function Arrow({ x, y, w }) {
  return (
    <path
      d={`M${x} ${y}H${x + w}M${x + w - 8} ${y - 7}L${x + w} ${y}L${x + w - 8} ${y + 7}`}
      className={styles.fineInk}
      data-dt-pop
    />
  );
}

function Check({ d }) {
  return <path d={d} className={styles.check} data-dt-draw />;
}

/* Small expense icons, drawn around a centre point. */
function ExpenseIcon({ kind, cx, cy }) {
  const ink = styles.fineInk;
  if (kind === "Fuel")
    return (
      <g>
        <rect x={cx - 5} y={cy - 6} width="8" height="12" rx="1.5" className={ink} />
        <path d={`M${cx + 3} ${cy - 3}l3 2v5`} className={ink} />
      </g>
    );
  if (kind === "Insurance")
    return <path d={`M${cx} ${cy - 7}l6 2.5v4q0 5-6 7.5q-6-2.5-6-7.5v-4z`} className={ink} />;
  if (kind === "Repairs")
    return (
      <g>
        <path d={`M${cx - 6} ${cy + 6}l7-7`} className={ink} />
        <circle cx={cx + 3} cy={cy - 3} r="3.2" className={ink} />
      </g>
    );
  return (
    <g>
      <circle cx={cx - 3} cy={cy} r="3.5" className={ink} />
      <path d={`M${cx + 0.5} ${cy}h7m-2.5 0v3`} className={ink} />
    </g>
  );
}

function Panels() {
  const copy = useCopy();

  return (
    <>
      {/* 01 · Platform income: every app's fares, tips and bonuses go on the T2125. */}
      <g data-dt-panel>
        <PanelTitle n={0} />
        {["Trip fares", "Tips", "Bonuses"].map((t, i) => {
          const y = 126 + i * 40;
          return (
            <g key={t} data-dt-pop>
              <rect x="52" y={y} width="214" height="30" rx="8" className={styles.paper} />
              <circle cx="69" cy={y + 15} r="6" className={styles.navy} />
              <text x="84" y={y + 20} className={styles.rowLabel}>
                {copy(t)}
              </text>
              <rect
                x="168"
                y={y + 11}
                width={[82, 52, 34][i]}
                height="8"
                rx="4"
                className={styles.yellow}
                data-dt-bar
              />
            </g>
          );
        })}
        <Arrow x={280} y={180} w={50} />
        <g data-dt-stamp>
          <rect x="344" y="134" width="160" height="92" rx="12" className={styles.yellowPanel} />
          <text x="424" y="180" className={styles.big} textAnchor="middle">
            T2125
          </text>
          <text x="424" y="202" className={styles.small} textAnchor="middle">
            {copy("Business income")}
          </text>
        </g>
        <circle cx="500" cy="134" r="14" className={styles.paper} />
        <Check d="M493 134l5 5 9-10" />
      </g>

      {/* 02 · Mileage: the logbook gives the business-use share. */}
      <g data-dt-panel style={{ opacity: 0 }}>
        <PanelTitle n={1} />
        <rect x="52" y="122" width="236" height="132" rx="10" className={styles.paper} />
        <text x="66" y="143" className={styles.rowLabel}>
          {copy("Logbook")}
        </text>
        <text x="274" y="143" className={styles.sub} textAnchor="end">
          {copy("Sample")}
        </text>
        <path d="M64 153H276" className={styles.pageRule} />
        {[
          ["Jan 6", "Airport", "38 km"],
          ["Jan 6", "Downtown", "22 km"],
          ["Jan 7", "Mississauga", "41 km"],
          ["Jan 8", "Scarborough", "29 km"],
        ].map(([d, where, km], i) => {
          const y = 174 + i * 22;
          return (
            <g key={d + where} data-dt-pop>
              <text x="66" y={y} className={styles.sub}>
                {copy(d)}
              </text>
              <text x="112" y={y} className={styles.cell}>
                {copy(where)}
              </text>
              <text x="274" y={y} className={styles.cell} textAnchor="end">
                {km}
              </text>
            </g>
          );
        })}
        <circle cx="412" cy="174" r="40" className={styles.ringTrack} />
        <circle
          cx="412"
          cy="174"
          r="40"
          className={styles.ring}
          transform="rotate(-90 412 174)"
          data-dt-draw
          data-to="90%"
        />
        <text x="412" y="182" className={styles.big} textAnchor="middle">
          90%
        </text>
        <text x="412" y="238" className={styles.small} textAnchor="middle">
          {copy("Business use")}
        </text>
        <text x="412" y="254" className={styles.sub} textAnchor="middle">
          {copy("27,000 ÷ 30,000 km")}
        </text>
      </g>

      {/* 03 · Vehicle expenses: only the business-use part is claimed. */}
      <g data-dt-panel style={{ opacity: 0 }}>
        <PanelTitle n={2} />
        {["Fuel", "Insurance", "Repairs", "Lease"].map((t, i) => {
          const x = 52 + (i % 2) * 124;
          const y = 126 + Math.floor(i / 2) * 58;
          return (
            <g key={t} data-dt-pop>
              <rect x={x} y={y} width="116" height="44" rx="10" className={styles.paper} />
              <circle cx={x + 22} cy={y + 22} r="13" className={styles.iconDot} />
              <ExpenseIcon kind={t} cx={x + 22} cy={y + 22} />
              <text x={x + 42} y={y + 27} className={styles.rowLabel}>
                {copy(t)}
              </text>
            </g>
          );
        })}
        <Arrow x={302} y={180} w={30} />
        <g data-dt-pop>
          <text x="420" y="168" className={styles.big} textAnchor="middle">
            × 90%
          </text>
          <text x="420" y="188" className={styles.sub} textAnchor="middle">
            {copy("business use")}
          </text>
        </g>
        <rect x="346" y="204" width="148" height="14" rx="7" className={styles.track} />
        <rect
          x="346"
          y="204"
          width="133"
          height="14"
          rx="7"
          className={styles.yellowPanel}
          data-dt-bar
        />
        <text x="420" y="242" className={styles.small} textAnchor="middle">
          {copy("Business share claimed")}
        </text>
      </g>

      {/* 04 · Phone & data: the bill is split, the business part claimed. */}
      <g data-dt-panel style={{ opacity: 0 }}>
        <PanelTitle n={3} />
        <rect x="60" y="122" width="74" height="132" rx="14" className={styles.paper} />
        <rect x="68" y="136" width="58" height="98" rx="6" className={styles.screen} />
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x={80 + i * 9}
            y={176 - i * 6}
            width="6"
            height={10 + i * 6}
            rx="1.5"
            className={styles.navy}
            data-dt-pop
          />
        ))}
        <rect x="88" y="242" width="18" height="4" rx="2" className={styles.navy} />
        <text x="160" y="146" className={styles.rowLabel}>
          {copy("Phone & data bill")}
        </text>
        <text x="160" y="164" className={styles.sub}>
          {copy("Sample month")}
        </text>
        <rect x="160" y="180" width="336" height="30" rx="8" className={styles.track} />
        <rect
          x="160"
          y="180"
          width="202"
          height="30"
          rx="8"
          className={styles.yellowPanel}
          data-dt-bar
        />
        <text x="160" y="232" className={styles.small}>
          {copy("Business part")}
        </text>
        <text x="496" y="232" className={styles.sub} textAnchor="end">
          {copy("Personal")}
        </text>
        <text x="160" y="250" className={styles.sub}>
          {copy("Only this part is claimed")}
        </text>
      </g>

      {/* 05 · GST/HST: registration and returns, if required. */}
      <g data-dt-panel style={{ opacity: 0 }}>
        <PanelTitle n={4} />
        <rect x="60" y="122" width="200" height="132" rx="10" className={styles.paper} />
        <text x="74" y="144" className={styles.rowLabel}>
          {copy("GST/HST return")}
        </text>
        <path d="M72 154H248" className={styles.pageRule} />
        {["Registration", "Tax collected", "Input tax credits"].map((t, i) => {
          const y = 166 + i * 28;
          return (
            <g key={t}>
              <rect x="74" y={y} width="16" height="16" rx="4" className={styles.paper} />
              <Check d={`M77.5 ${y + 8}l3.5 3.5 6-7`} />
              <text x="100" y={y + 13} className={styles.cell}>
                {copy(t)}
              </text>
            </g>
          );
        })}
        <g data-dt-stamp>
          <circle cx="400" cy="186" r="56" className={styles.yellowPanel} />
          <circle cx="400" cy="186" r="46" className={styles.stampRing} />
          <text x="400" y="182" className={styles.stampText} textAnchor="middle">
            {copy("GST/HST")}
          </text>
          <text x="400" y="200" className={styles.stampText} textAnchor="middle">
            {copy("FILED")}
          </text>
        </g>
      </g>

      {/* 06 · CRA audit support: the logbook and receipts are ready. */}
      <g data-dt-panel style={{ opacity: 0 }}>
        <PanelTitle n={5} />
        <path
          d="M60 140V130Q60 122 68 122H118L128 132H252Q260 132 260 140V246Q260 254 252 254H68Q60 254 60 246Z"
          className={styles.yellowPanel}
        />
        <g data-dt-pop>
          <rect
            x="78"
            y="140"
            width="120"
            height="80"
            rx="6"
            className={styles.paper}
            transform="rotate(-4 138 180)"
          />
          <rect
            x="122"
            y="136"
            width="120"
            height="80"
            rx="6"
            className={styles.paper}
            transform="rotate(3 182 176)"
          />
        </g>
        <rect x="60" y="166" width="200" height="88" rx="10" className={styles.paper} />
        <text x="76" y="196" className={styles.rowLabel}>
          {copy("Logbook")}
        </text>
        <text x="76" y="214" className={styles.sub}>
          {copy("Receipts · Statements")}
        </text>
        <text x="76" y="238" className={styles.small}>
          {copy("Kept 6 years")}
        </text>
        <g data-dt-stamp>
          <path
            d="M410 124L452 140V174Q452 212 410 230Q368 212 368 174V140Z"
            className={styles.yellowPanel}
          />
        </g>
        <path d="M392 176l12 12 22-24" className={styles.bigCheck} data-dt-draw />
        <text x="410" y="254" className={styles.small} textAnchor="middle">
          {copy("Ready for review")}
        </text>
      </g>
    </>
  );
}

function Taxi() {
  const wheels = [236, 352];
  const squares = [];
  for (let i = 0; i < 21; i += 1) {
    squares.push(
      <rect
        key={i}
        x={212 + i * 8}
        y={i % 2 ? 396 : 392}
        width="8"
        height="4"
        className={styles.navy}
      />,
    );
  }
  return (
    <g data-dt-car>
      {/* Roof sign */}
      <path d="M287 346V341M307 346V341" className={styles.fineInk} />
      <rect x="276" y="327" width="42" height="15" rx="3" className={styles.yellowPanel} />
      <text x="297" y="338.5" className={styles.signText} textAnchor="middle">
        TAXI
      </text>
      {/* Body */}
      <path
        d="M202 404V390Q202 379 214 376L240 371L262 352Q268 346 278 346H320Q330 346 337 353L355 370L374 374Q386 377 386 390V404Q386 410 380 410H208Q202 410 202 404Z"
        className={styles.body}
      />
      <path d="M248 370L265 355Q269 351 276 351H294V370Z" className={styles.navy} />
      <path d="M300 351H319Q326 351 331 356L346 370H300Z" className={styles.navy} />
      {squares}
      <path d="M297 374V404M268 382H278M316 382H326" className={styles.fineInk} />
      <rect x="378" y="380" width="8" height="6" rx="2" className={styles.light} />
      <rect x="202" y="380" width="5" height="8" rx="1.5" className={styles.navy} />
      {wheels.map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="410" r="19" className={styles.navy} />
          <g data-dt-wheel data-cx={cx}>
            <circle cx={cx} cy="410" r="15" className={styles.tyre} />
            <circle cx={cx} cy="410" r="7" className={styles.hub} />
            <path d={`M${cx - 7} 410H${cx + 7}M${cx} 403V417`} className={styles.spoke} />
          </g>
        </g>
      ))}
    </g>
  );
}

/** Original DriveTax desk: a taxi on the road and the six things we handle. */
export default function DriveDesk() {
  return (
    <DriveDeskAnimator>
      <svg viewBox="0 56 560 404" className={styles.scene} aria-hidden="true">
        {/* The card */}
        <rect x="36" y="76" width="500" height="196" rx="18" className={styles.navy} />
        <rect x="30" y="70" width="500" height="196" rx="18" className={styles.card} />
        <Panels />

        {/* The road */}
        <g data-dt-city>
          {[0, 560].map((off) => (
            <g key={off}>
              {BLOCKS.map(([x, w, h]) => (
                <rect
                  key={x}
                  x={x + off}
                  y={GROUND - h}
                  width={w}
                  height={h}
                  rx="3"
                  className={styles.block}
                />
              ))}
              {TREES.map((x) => (
                <g key={x}>
                  <path d={`M${x + off} ${GROUND}V${GROUND - 16}`} className={styles.trunk} />
                  <circle cx={x + off} cy={GROUND - 26} r="12" className={styles.tree} />
                </g>
              ))}
            </g>
          ))}
        </g>
        <rect x="0" y={GROUND} width="560" height="34" className={styles.navy} />
        <path d={`M-40 ${GROUND + 17}H600`} className={styles.dash} data-dt-dash />
        <Taxi />
      </svg>
    </DriveDeskAnimator>
  );
}
