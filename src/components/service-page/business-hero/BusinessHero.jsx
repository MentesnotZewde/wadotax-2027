import { Decor } from "@/components/seasonal/Seasonal";
import { useCopy } from "@/i18n/copy";
import BusinessHeroAnimator from "./BusinessHeroAnimator";
import styles from "./BusinessHero.module.css";

/** An original paper-and-folder illustration, built in the brand's line style. */
export default function BusinessHero() {
  const copy = useCopy();

  return (
    <BusinessHeroAnimator>
      <div className={styles.composition} aria-hidden="true">
        <svg viewBox="0 0 560 480" className={styles.backdrop}>
          <ellipse cx="295" cy="256" rx="197" ry="181" className={styles.wash} />
          <path d="M100 143C42 142 45 64 100 69C174 76 104 202 187 229" className={styles.guide} />
          <path
            d="M455 155C529 172 524 304 471 333C443 349 416 342 403 361"
            className={styles.guide}
          />
          <path
            d="M100 143C42 142 45 64 100 69C174 76 104 202 187 229"
            className={styles.route}
            data-route
          />
          <path
            d="M455 155C529 172 524 304 471 333C443 349 416 342 403 361"
            className={styles.route}
            data-route
          />
          <g className={styles.spark} data-spark>
            <path d="M399 49V73M387 61H411M391 53L407 69M407 53L391 69" />
            <circle cx="91" cy="308" r="7" className={styles.yellow} />
            <path d="M125 406L133 398M145 413V402" />
          </g>
        </svg>

        <div className={styles.invoice} data-invoice>
          <svg viewBox="0 0 124 154">
            <path
              d="M10 8H114V138L105 144L96 138L87 144L78 138L69 144L60 138L51 144L42 138L33 144L24 138L10 144Z"
              className={styles.paper}
            />
            <path d="M20 8V1H43V8" className={styles.line} />
            <text x="25" y="39" className={styles.smallLabel}>
              {copy("INVOICE")}
            </text>
            <path d="M26 56H96M26 69H84M26 82H91" className={styles.fineLine} />
            <path d="M26 103H96" className={styles.line} />
            <rect x="26" y="115" width="43" height="10" rx="3" className={styles.yellow} />
            <path d="M83 118L88 123L98 112" className={styles.line} />
          </svg>
        </div>

        <div className={styles.receipts} data-receipts>
          <svg viewBox="0 0 124 150">
            <path d="M11 15H102L115 28V140H11Z" className={styles.paperBack} />
            <path
              d="M5 7H94L108 21V133L98 128L89 134L80 128L71 134L62 128L53 134L44 128L35 134L26 128L17 134L5 128Z"
              className={styles.paper}
            />
            <path d="M94 7V22H108" className={styles.line} />
            <text x="18" y="49" className={styles.smallLabel}>
              {copy("RECEIPTS")}
            </text>
            <path d="M19 66H89M19 80H74M19 94H84" className={styles.fineLine} />
            <path d="M19 112H52" className={styles.line} />
            <circle cx="81" cy="112" r="7" className={styles.yellow} />
          </svg>
        </div>

        <div className={styles.folder} data-folder>
          <Decor slot="business.folder" />
          <svg viewBox="0 0 320 340">
            <path
              d="M20 100V77Q20 65 32 65H111L133 85H293Q306 85 306 98V317Q306 330 292 330H33Q20 330 20 317Z"
              className={styles.folderBack}
            />
            <rect
              x="53"
              y="24"
              width="226"
              height="277"
              rx="10"
              transform="rotate(6 166 162)"
              className={styles.paperBack}
            />
            <rect x="39" y="19" width="231" height="278" rx="10" className={styles.paper} />
            <text x="59" y="60" className={styles.fileTitle}>
              {copy("Business tax")}
            </text>
            <text x="59" y="81" className={styles.fileSubtitle}>
              {copy("THE EVERYDAY, ORGANIZED.")}
            </text>
            <path d="M59 101H250" className={styles.rule} />

            {[
              { label: "Income", y: 133, width: 83 },
              { label: "Expenses", y: 182, width: 105 },
              { label: "Review", y: 231, width: 71 },
            ].map(({ label, y, width }) => (
              <g key={label}>
                <text x="60" y={y} className={styles.rowLabel}>
                  {copy(label)}
                </text>
                <rect
                  x="60"
                  y={y + 10}
                  width={width}
                  height="4"
                  rx="2"
                  className={styles.inkLine}
                />
                <circle cx="237" cy={y - 6} r="11" className={styles.checkCircle} />
                <path
                  d={`M232 ${y - 6}L236 ${y - 2}L243 ${y - 10}`}
                  className={styles.check}
                  data-check
                />
              </g>
            ))}

            <path
              d="M19 245H115L133 261H308V319Q308 332 294 332H32Q19 332 19 319Z"
              className={styles.folderShadow}
            />
            <path
              d="M12 238H108L126 254H301V312Q301 325 287 325H25Q12 325 12 312Z"
              className={styles.folderFront}
            />
            <image href="/brand/wadotax-logo.svg" x="32" y="270" width="36" height="40" />
            <text x="85" y="294" className={styles.folderLabel}>
              {copy("YOUR TAX FILE")}
            </text>
            <g data-seal>
              <circle cx="266" cy="288" r="23" className={styles.navy} />
              <path d="M256 288L263 295L277 280" className={styles.sealCheck} />
            </g>
          </svg>
        </div>

        <div className={styles.calculator} data-calculator>
          <svg viewBox="0 0 100 132">
            <rect x="7" y="6" width="84" height="119" rx="12" className={styles.calculatorBody} />
            <rect x="19" y="19" width="60" height="28" rx="4" className={styles.yellow} />
            <path d="M47 33H69" className={styles.line} />
            {[0, 1, 2].flatMap((row) =>
              [0, 1, 2].map((col) => (
                <rect
                  key={`${row}-${col}`}
                  x={19 + col * 23}
                  y={59 + row * 20}
                  width="14"
                  height="12"
                  rx="3"
                  className={row === 2 && col === 2 ? styles.yellow : styles.key}
                />
              )),
            )}
          </svg>
        </div>

        {["invoice", "receipt"].map((source) => (
          <div
            key={source}
            className={`${styles.slip} ${styles[source === "invoice" ? "slipLeft" : "slipRight"]}`}
            data-slip={source}
          >
            <svg viewBox="0 0 36 44">
              <path d="M3 2H24L33 11V41H3Z" className={styles.slipPaper} />
              <path d="M24 2V12H33M10 21H25M10 29H22" className={styles.line} />
            </svg>
          </div>
        ))}
      </div>
    </BusinessHeroAnimator>
  );
}
