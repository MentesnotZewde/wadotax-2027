import { useCopy } from "@/i18n/copy";
import CorporateDeskAnimator from "./CorporateDeskAnimator";
import styles from "./CorporateDesk.module.css";

/* Timeline: one month = 70 units from the year end at x 70 (canada.ca: T2 due
   six months after the year end; balance generally due two or three months after). */
const MONTH = 70;
const YEAR_END = 70;
const at = (m) => YEAR_END + m * MONTH;
const FILED_AT = at(5);

/* The three records a T2 is prepared from, resting beside the return. Each
   flies into its row; data-x / data-y / data-r give the resting pose. */
const PAPERS = [
  { key: "statements", x: 98, y: 236, r: -9, row: 0 },
  { key: "schedules", x: 92, y: 362, r: 7, row: 1 },
  { key: "people", x: 468, y: 262, r: 8, row: 2 },
];
const ROWS = ["Statements", "Schedules", "Shareholders"];
const ROW_Y = [214, 262, 310];

/** Original corporate desk: records go into the T2 and it is filed before the due date. */
export default function CorporateDesk() {
  const copy = useCopy();

  return (
    <CorporateDeskAnimator>
      <svg viewBox="0 0 560 460" className={styles.scene} aria-hidden="true">
        <ellipse cx="280" cy="296" rx="236" ry="132" className={styles.wash} />
        <path d="M50 432H510M78 444H150M420 444H482" className={styles.deskLine} />

        {/* Year-end timeline */}
        <g data-corp-timeline>
          <rect
            x={at(2)}
            y="47"
            width={MONTH}
            height="22"
            rx="11"
            className={styles.band}
            data-corp-band
          />
          <path d={`M${YEAR_END} 58H${at(6)}`} className={styles.rule} />
          <path d={`M${YEAR_END} 58H${FILED_AT}`} className={styles.progress} data-corp-progress />
          {Array.from({ length: 7 }, (_, m) => (
            <circle
              key={m}
              cx={at(m)}
              cy="58"
              r={m === 0 || m === 6 ? 6 : 3}
              className={m === 0 || m === 6 ? styles.navy : styles.monthDot}
            />
          ))}
          <text x={YEAR_END} y="92" className={styles.label} textAnchor="middle">
            {copy("Year end")}
          </text>
          <text x={at(2.5)} y="92" className={styles.label} textAnchor="middle">
            {copy("Balance due")}
          </text>
          <text x={at(2.5)} y="110" className={styles.sub} textAnchor="middle">
            {copy("2–3 months")}
          </text>
          <text x={at(6)} y="92" className={styles.label} textAnchor="middle">
            {copy("T2 due")}
          </text>
          <text x={at(6)} y="110" className={styles.sub} textAnchor="middle">
            {copy("6 months")}
          </text>
          <g transform={`translate(${FILED_AT} 58)`} data-corp-dot>
            <circle r="9" className={styles.dot} />
          </g>
        </g>

        {/* The T2 return */}
        <g data-corp-t2>
          <g transform="rotate(-2.5 280 290)">
            <rect x="198" y="148" width="180" height="252" rx="8" className={styles.paperBack} />
            <rect x="190" y="140" width="180" height="252" rx="8" className={styles.paper} />
            <path
              d="M190 148Q190 140 198 140H362Q370 140 370 148V184H190Z"
              className={styles.yellow}
            />
            <path d="M190 184H370" className={styles.fineInk} />
            <text x="206" y="171" className={styles.t2}>
              T2
            </text>
            <text x="240" y="168" className={styles.small}>
              {copy("Corporation return")}
            </text>
            {ROWS.map((label, i) => (
              <g key={label}>
                <rect x="206" y={ROW_Y[i]} width="20" height="20" rx="4" className={styles.box} />
                <path
                  d={`M210 ${ROW_Y[i] + 10}L215 ${ROW_Y[i] + 15}L223 ${ROW_Y[i] + 5}`}
                  className={styles.check}
                  data-corp-check={i}
                />
                <text x="236" y={ROW_Y[i] + 15} className={styles.rowLabel}>
                  {copy(label)}
                </text>
                <path d={`M236 ${ROW_Y[i] + 30}H352`} className={styles.pageRule} />
              </g>
            ))}
            <path d="M206 364H300" className={styles.pageRule} />
            <path d="M210 360Q222 348 232 358T256 356" className={styles.fineInk} />
          </g>
        </g>

        {/* Records the return is prepared from */}
        {PAPERS.map((paper) => (
          <g
            key={paper.key}
            transform={`translate(${paper.x} ${paper.y}) rotate(${paper.r})`}
            data-corp-paper={paper.row}
            data-x={paper.x}
            data-y={paper.y}
            data-r={paper.r}
          >
            <rect x="-38" y="-48" width="76" height="96" rx="6" className={styles.paper} />
            {paper.key === "statements" ? (
              <>
                <path d="M-26-34H8M-26-24H18" className={styles.inkLine} />
                <rect x="-24" y="2" width="11" height="30" rx="2" className={styles.navy} />
                <rect x="-7" y="-10" width="11" height="42" rx="2" className={styles.yellow} />
                <rect x="10" y="10" width="11" height="22" rx="2" className={styles.navy} />
                <path d="M-28 34H28" className={styles.fineInk} />
              </>
            ) : null}
            {paper.key === "schedules" ? (
              <>
                <rect x="-26" y="-38" width="30" height="14" rx="3" className={styles.yellow} />
                <path
                  d="M-26-12H26M-26 0H20M-26 12H26M-26 24H12M-26 36H22"
                  className={styles.inkLine}
                />
              </>
            ) : null}
            {paper.key === "people" ? (
              <>
                <circle cx="-12" cy="-22" r="9" className={styles.yellow} />
                <path d="M-27 4Q-27-10-12-10Q3-10 3 4Z" className={styles.yellow} />
                <circle cx="13" cy="-16" r="8" className={styles.navy} />
                <path d="M0 8Q0-5 13-5Q26-5 26 8Z" className={styles.navy} />
                <path d="M-26 22H26M-26 34H14" className={styles.inkLine} />
              </>
            ) : null}
          </g>
        ))}

        {/* Calculator */}
        <g transform="rotate(10 476 380)" data-corp-calc>
          <rect x="446" y="336" width="62" height="92" rx="10" className={styles.yellowPanel} />
          <rect x="456" y="347" width="42" height="20" rx="3" className={styles.paper} />
          {[0, 1, 2].flatMap((row) =>
            [0, 1, 2].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={456 + col * 15}
                y={376 + row * 15}
                width="10"
                height="9"
                rx="2"
                className={row === 2 && col === 2 ? styles.navy : styles.key}
              />
            )),
          )}
        </g>

        {/* Filed stamp */}
        <g transform="translate(350 378) rotate(-12)" data-corp-stamp>
          <circle r="38" className={styles.stamp} />
          <circle r="31" className={styles.stampRing} />
          <path d="M-12-6L-3 3L13-13" className={styles.stampCheck} />
          <text y="20" className={styles.stampText} textAnchor="middle">
            {copy("FILED")}
          </text>
        </g>

        <g className={styles.spark} data-corp-spark>
          <path d="M150 150V166M142 158H158" />
          <path d="M420 170L428 162M436 178V168" />
          <circle cx="44" cy="300" r="4" />
        </g>
      </svg>
    </CorporateDeskAnimator>
  );
}
