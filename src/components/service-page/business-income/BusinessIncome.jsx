import { useCopy } from "@/i18n/copy";
import BusinessIncomeAnimator from "./BusinessIncomeAnimator";
import styles from "./BusinessIncome.module.css";

const RECORDS = Array.from({ length: 6 }, (_, i) => ({
  left: `M125 ${244 + i * 18}Q182 ${240 + i * 18} 248 ${257 + i * 18}`,
  right: `M313 ${253 + i * 18}Q365 ${239 + i * 18} 432 ${242 + i * 18}`,
  flight: `M128 128C204 55 248 166 187 ${244 + i * 18}`,
}));

/** Original accounting desk: paper, an open book and a pencil doing the work. */
export default function BusinessIncome() {
  const copy = useCopy();

  return (
    <BusinessIncomeAnimator>
      <svg viewBox="0 0 560 460" className={styles.scene} aria-hidden="true">
        <ellipse cx="286" cy="284" rx="222" ry="128" className={styles.wash} />
        <path d="M55 426H505M80 438H155M424 438H476" className={styles.deskLine} />

        <g data-desk-receipts>
          <g transform="rotate(-13 131 133)">
            <rect x="76" y="61" width="99" height="142" rx="6" className={styles.paperBack} />
            <rect
              x="85"
              y="56"
              width="99"
              height="142"
              rx="6"
              transform="rotate(8 135 128)"
              className={styles.paper}
            />
            <path
              d="M93 61H188V194L177 188L166 195L155 188L144 195L133 188L122 195L111 188L100 195L93 188Z"
              className={styles.paper}
            />
            <rect x="109" y="79" width="61" height="25" rx="3" className={styles.yellowPanel} />
            <circle cx="139" cy="91.5" r="6" className={styles.fineInk} />
            <path
              d="M116 91H121M157 91H163M110 122H170M110 135H157M110 148H166M110 168H143"
              className={styles.receiptInk}
            />
          </g>
        </g>

        <g data-desk-calculator transform="rotate(-12 64 327)">
          <rect x="26" y="265" width="79" height="124" rx="12" className={styles.yellowPanel} />
          <rect x="39" y="280" width="53" height="27" rx="4" className={styles.paper} />
          <path d="M63 293H83" className={styles.ink} />
          {[0, 1, 2].flatMap((row) =>
            [0, 1, 2].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={39 + col * 20}
                y={320 + row * 19}
                width="12"
                height="11"
                rx="2"
                className={row === 2 && col === 2 ? styles.navy : styles.key}
              />
            )),
          )}
        </g>

        <g data-desk-book>
          <path
            d="M83 201Q174 180 280 215Q369 180 472 196L488 385Q382 371 280 405Q176 374 69 388Z"
            className={styles.bookShadow}
          />
          <path
            d="M83 194Q174 173 280 208Q369 173 472 189L483 378Q382 364 280 398Q176 367 70 381Z"
            className={styles.cover}
          />
          <path
            d="M86 189Q178 172 280 210Q375 174 469 185L478 369Q374 356 280 388Q174 357 78 369Z"
            className={styles.paperBack}
          />
          <path d="M91 180Q180 168 280 204L280 376Q181 343 82 358Z" className={styles.paper} />
          <path
            d="M280 204Q379 168 466 180L476 358Q380 343 280 376Z"
            className={styles.bookRight}
          />
          <path
            d="M280 205V377M86 363Q178 350 277 383M286 383Q385 350 473 363"
            className={styles.fineInk}
          />
          <text x="123" y="215" transform="rotate(5 123 215)" className={styles.bookTitle}>
            {copy("Income")}
          </text>
          <path d="M123 227Q180 225 250 242M312 230Q370 215 434 218" className={styles.pageRule} />
          {RECORDS.map((record, i) => (
            <g key={i}>
              <circle cx="112" cy={242 + i * 18} r="2.6" className={styles.navy} />
              <path d={record.left} className={styles.recordInk} data-desk-left={i} />
              <path d={record.right} className={styles.recordInk} data-desk-right={i} />
            </g>
          ))}
          <path d="M272 383L280 386L289 382V419L280 413L272 419Z" className={styles.bookmark} />
        </g>

        <g className={styles.flightPaths}>
          {RECORDS.map((record, i) => (
            <path key={i} d={record.flight} data-desk-flight={i} />
          ))}
        </g>
        {RECORDS.map((_, i) => (
          <g key={i} className={styles.slip} data-desk-slip={i}>
            <path d="M-13-18H5L14-9V18H-13Z" className={styles.paper} />
            <path d="M5-18V-8H14" className={styles.fineInk} />
            <path d="M-6-2H7M-6 5H7M-6 12H2" className={styles.receiptInk} />
            <path d="M-6-10H-1" className={styles.yellowStroke} />
          </g>
        ))}

        <g transform="translate(430 332)" data-desk-pen>
          <g transform="rotate(28)">
            <path d="M-8-146H8V-17L0 0L-8-17Z" className={styles.yellowPanel} />
            <path d="M-8-146Q-8-154 0-154Q8-154 8-146V-132H-8Z" className={styles.paper} />
            <path d="M-8-128H8M-3-122V-22M-8-17H8" className={styles.fineInk} />
            <path d="M-3-6L0 0L3-6Z" className={styles.navy} />
          </g>
        </g>

        <g data-desk-coffee>
          <path d="M516 332C552 324 551 363 521 364" className={styles.cupHandleOutline} />
          <path d="M516 332C552 324 551 363 521 364" className={styles.cupHandle} />
          <path d="M474 323H522L517 381Q497 391 479 381Z" className={styles.paper} />
          <ellipse cx="498" cy="323" rx="24" ry="8" className={styles.paper} />
          <path d="M483 325Q498 319 513 325" className={styles.coffee} />
          <path d="M480 352Q498 359 519 352V365Q498 372 481 365Z" className={styles.yellow} />
          <g className={styles.steam} data-desk-steam>
            <path d="M490 307C478 292 502 288 491 272M506 306C496 294 517 285 506 269" />
          </g>
        </g>

        <g data-desk-tick>
          <circle cx="428" cy="394" r="24" className={styles.checkSeal} />
          <path d="M417 394L425 402L440 384" className={styles.checkInk} data-desk-check />
        </g>
        <g className={styles.spark} data-desk-spark>
          <path d="M413 69V89M403 79H423M406 72L420 86M420 72L406 86" />
          <circle cx="65" cy="216" r="5" />
          <path d="M202 72L208 64M219 80V69" />
        </g>
      </svg>
    </BusinessIncomeAnimator>
  );
}
