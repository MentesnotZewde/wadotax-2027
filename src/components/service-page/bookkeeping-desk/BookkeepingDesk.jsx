import { useCopy } from "@/i18n/copy";
import BookkeepingDeskAnimator from "./BookkeepingDeskAnimator";
import styles from "./BookkeepingDesk.module.css";

/* canada.ca: records must be complete and supported by documents, and are
   generally kept for six years. The scene enters receipts in the books,
   matches each entry to the bank statement and files the paper away. */
const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const ROWS = [
  { label: "Sales", y: 204 },
  { label: "Supplies", y: 240 },
  { label: "Phone", y: 276 },
  { label: "Fuel", y: 312 },
];
const RECEIPT_LINES = [206, 232, 258, 284];

/** Original bookkeeping desk: receipt → books → bank → reconciled → kept. */
export default function BookkeepingDesk() {
  const copy = useCopy();

  return (
    <BookkeepingDeskAnimator>
      <svg viewBox="0 0 560 460" className={styles.scene} aria-hidden="true">
        <ellipse cx="280" cy="286" rx="244" ry="140" className={styles.wash} />
        <path d="M44 444H516M74 454H146M424 454H486" className={styles.deskLine} />

        {/* The year, month by month */}
        <g data-book-strip>
          {MONTHS.map((m, i) => {
            const x = 52 + i * 39;
            return (
              <g key={i}>
                <rect x={x} y="40" width="31" height="30" rx="8" className={styles.month} />
                <rect
                  x={x}
                  y="40"
                  width="31"
                  height="30"
                  rx="8"
                  className={styles.monthDone}
                  data-book-month={i}
                />
                <text x={x + 15.5} y="60" className={styles.monthText} textAnchor="middle">
                  {m}
                </text>
              </g>
            );
          })}
        </g>

        {/* Receipt */}
        <g data-book-receipt>
          <g transform="rotate(-6 92 240)">
            <path
              d="M40 160H144V318L131 310L118 318L105 310L92 318L79 310L66 318L53 310L40 318Z"
              className={styles.paper}
            />
            <rect x="56" y="172" width="72" height="18" rx="3" className={styles.yellow} />
            {RECEIPT_LINES.map((y, i) => (
              <g key={y}>
                <rect
                  x="50"
                  y={y - 8}
                  width="84"
                  height="16"
                  rx="3"
                  className={styles.mark}
                  data-book-mark={i}
                />
                <path d={`M56 ${y}H100M110 ${y}H128`} className={styles.receiptInk} />
              </g>
            ))}
          </g>
        </g>

        {/* The books */}
        <g data-book-ledger>
          <rect x="196" y="148" width="168" height="196" rx="10" className={styles.paperBack} />
          <rect x="188" y="140" width="168" height="196" rx="10" className={styles.paper} />
          <path d="M188 150Q188 140 198 140H346Q356 140 356 150V174H188Z" className={styles.navy} />
          <text x="204" y="163" className={styles.headLight}>
            {copy("Books")}
          </text>
          {ROWS.map((row, i) => (
            <g key={row.label}>
              <text x="204" y={row.y + 4} className={styles.rowLabel}>
                {copy(row.label)}
              </text>
              <path d={`M290 ${row.y}H340`} className={styles.entry} data-book-entry={i} />
              <path d={`M204 ${row.y + 16}H340`} className={styles.pageRule} />
            </g>
          ))}
        </g>

        {/* Links: each entry matched to the bank statement */}
        {ROWS.map((row, i) => (
          <path
            key={row.label}
            d={`M358 ${row.y}C374 ${row.y - 10} 384 ${row.y + 10} 400 ${row.y}`}
            className={styles.link}
            data-book-link={i}
          />
        ))}

        {/* Bank statement */}
        <g data-book-bank>
          <rect x="402" y="150" width="122" height="186" rx="8" className={styles.paper} />
          <text x="416" y="176" className={styles.head}>
            {copy("Bank")}
          </text>
          <path d="M416 184H508" className={styles.fineInk} />
          {ROWS.map((row, i) => (
            <g key={row.label}>
              <path d={`M416 ${row.y}H476`} className={styles.receiptInk} />
              <g transform={`translate(500 ${row.y})`} data-book-tick={i}>
                <circle r="9" className={styles.tick} />
                <path d="M-4 0L-1 3L4-3" className={styles.tickInk} />
              </g>
            </g>
          ))}
        </g>

        {/* Reconciled */}
        <g transform="translate(356 372)" data-book-badge>
          <rect x="-86" y="-18" width="172" height="36" rx="18" className={styles.badge} />
          <path d="M-62 0L-55 7L-42-7" className={styles.tickInk} />
          <text x="10" y="5" className={styles.badgeText} textAnchor="middle">
            {copy("Reconciled")}
          </text>
        </g>

        {/* Kept for six years */}
        <g data-book-box>
          <path d="M60 386H170V440H60Z" className={styles.box} />
          <path d="M54 372H176V390H54Z" className={styles.yellowPanel} />
          <text x="115" y="420" className={styles.boxText} textAnchor="middle">
            {copy("Kept 6 years")}
          </text>
        </g>
        <g transform="translate(92 240)" className={styles.copy} data-book-copy>
          <path d="M-16-22H16V22L10 18L4 22L-2 18L-8 22L-16 18Z" className={styles.paper} />
          <path d="M-9-10H9M-9-2H9M-9 6H3" className={styles.receiptInk} />
        </g>

        <g className={styles.spark} data-book-spark>
          <path d="M176 112V128M168 120H184" />
          <path d="M520 118L528 110M534 126V116" />
          <circle cx="30" cy="360" r="4" />
        </g>
      </svg>
    </BookkeepingDeskAnimator>
  );
}
