import { Decor } from "@/components/seasonal/Seasonal";
import { useCopy } from "@/i18n/copy";
import { useId } from "react";
import GstHeroAnimator from "./GstHeroAnimator";
import styles from "./GstHero.module.css";

// Regular-method illustration only: no other adjustments, rebates or instalments.
const collected = 650;
const credits = 210;
const net = collected - credits;
const money = (value) => value.toFixed(2);
const keys = [
  ["7", 166, 306],
  ["8", 220, 306],
  ["9", 274, 306],
  ["+", 328, 306],
  ["4", 166, 334],
  ["5", 220, 334],
  ["6", 274, 334],
  ["−", 328, 334],
  ["1", 166, 362],
  ["2", 220, 362],
  ["3", 274, 362],
  ["0", 166, 390],
  ["00", 220, 390],
  ["·", 274, 390],
];

/** A paper-feed adding machine, not an actual calculator or tax return. */
export default function GstHero() {
  const copy = useCopy();

  const receiptClip = useId();

  return (
    <GstHeroAnimator>
      <svg viewBox="0 0 560 460" className={styles.scene} aria-hidden="true" focusable="false">
        <defs>
          <clipPath id={receiptClip}>
            <rect x="167" y="14" width="197" height="225" />
          </clipPath>
        </defs>
        <ellipse cx="280" cy="442" rx="196" ry="8" className={styles.shadow} />
        <path
          d="M93 130C37 126 34 205 84 217M465 224C533 210 540 310 492 330"
          className={styles.trail}
        />

        <g data-gst-calendar>
          <g transform="rotate(8 439 125)">
            <rect x="387" y="69" width="105" height="116" rx="9" className={styles.paperBack} />
          </g>
          <rect x="381" y="59" width="105" height="116" rx="9" className={styles.calendar} />
          <path d="M382 89H485" className={styles.ink} />
          <path d="M402 52V67M465 52V67" className={styles.ink} />
          <text x="433.5" y="81" textAnchor="middle" className={styles.micro}>
            {copy("YOUR PERIOD")}
          </text>
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={398 + col * 20}
                y={102 + row * 21}
                width="9"
                height="9"
                rx="2"
                className={styles.calendarDot}
              />
            )),
          )}
          <g data-gst-period-mark>
            <rect x="413" y="117" width="19" height="19" rx="4" className={styles.yellow} />
            <path d="M418 126L421 129L427 122" className={styles.check} />
          </g>
        </g>

        <g data-gst-sales>
          <g transform="rotate(-13 102 220)">
            <path d="M53 151H127L148 172V284H53Z" className={styles.paper} />
            <path d="M127 151V172H148" className={styles.ink} />
            <rect x="66" y="182" width="62" height="15" rx="2" className={styles.yellow} />
            <text x="69" y="193" className={styles.micro}>
              {copy("SALES")}
            </text>
            <path d="M67 211H131M67 223H121M67 235H130M67 259H107" className={styles.rule} />
          </g>
        </g>

        <g data-gst-expenses>
          <g transform="rotate(11 455 330)">
            <path
              d="M417 270H491V385L485 381L479 386L473 381L467 386L461 381L455 386L449 381L443 386L437 381L431 386L425 381L417 386Z"
              className={styles.paper}
            />
            <text x="429" y="295" className={styles.micro}>
              {copy("EXPENSES")}
            </text>
            <path d="M429 310H480M429 322H471M429 334H479M429 354H459" className={styles.rule} />
            <circle cx="477" cy="357" r="6" className={styles.yellow} />
          </g>
        </g>

        <g className={styles.paperWindow} clipPath={`url(#${receiptClip})`}>
          <g data-gst-print>
            <path
              d="M178 37Q178 24 191 24H339Q353 24 353 37V246L344 241L335 247L326 241L317 247L308 241L299 247L290 241L281 247L272 241L263 247L254 241L245 247L236 241L227 247L218 241L209 247L200 241L191 247L178 241Z"
              className={styles.paper}
            />
            <path d="M179 44H352" className={styles.rule} />
            <text x="194" y="77" className={styles.title}>
              {copy("GST / HST")}
            </text>
            <text x="194" y="95" className={styles.micro}>
              {copy("REGULAR METHOD · SAMPLE")}
            </text>
            <path d="M194 109H336" className={styles.rule} />
            <text x="194" y="133" className={styles.label}>
              {copy("Collected")}
            </text>
            <text x="336" y="133" textAnchor="end" className={styles.amount}>
              {money(collected)}
            </text>
            <text x="194" y="157" className={styles.label}>
              {copy("Eligible ITCs")}
            </text>
            <text x="336" y="157" textAnchor="end" className={styles.amount}>
              −{money(credits)}
            </text>
            <path d="M194 170H336" className={styles.rule} />
            <rect x="191" y="180" width="149" height="25" rx="3" className={styles.yellow} />
            <text x="198" y="197" className={styles.label}>
              {copy("Net tax")}
            </text>
            <text x="334" y="197" textAnchor="end" className={styles.amount}>
              {money(net)}
            </text>
            <path d="M197 213L201 217L209 207" className={styles.check} data-gst-check />
            <text x="219" y="218" className={styles.micro}>
              {copy("WORKING SUMMARY")}
            </text>
          </g>
        </g>

        <g data-gst-machine>
          <path
            d="M148 221H382Q396 221 401 235L426 409Q428 423 414 430H144Q130 427 132 413L132 241Q132 221 148 221Z"
            className={styles.bevel}
          />
          <path
            d="M146 221H381Q393 221 396 234L416 404Q417 416 404 419H145Q132 419 132 407V237Q132 221 146 221Z"
            className={styles.machine}
          />
          <rect x="159" y="223" width="208" height="11" rx="5.5" className={styles.slot} />
          <path d="M172 225H353" className={styles.rule} />
          <rect x="154" y="245" width="222" height="56" rx="7" className={styles.screen} />
          {[
            ["collected", "COLLECTED", money(collected)],
            ["credits", "ELIGIBLE ITCs", money(credits)],
            ["net", "NET TAX", money(net)],
          ].map(([id, label, value]) => (
            <g
              key={id}
              data-gst-display={id}
              className={id === "net" ? undefined : styles.alternate}
            >
              <text x="168" y="261" className={styles.micro}>
                {copy(label)}
              </text>
              <text x="362" y="291" textAnchor="end" className={styles.readout}>
                {value}
              </text>
            </g>
          ))}
          {keys.map(([label, x, y]) => (
            <g key={label} data-gst-key={label}>
              <rect x={x} y={y} width="42" height="22" rx="4" className={styles.key} />
              <text x={x + 21} y={y + 16} textAnchor="middle" className={styles.keyLabel}>
                {copy(label)}
              </text>
            </g>
          ))}
          <g data-gst-key="equals">
            <rect
              x="328"
              y="362"
              width="42"
              height="50"
              rx="5"
              className={`${styles.key} ${styles.equals}`}
            />
            <text
              x="349"
              y="394"
              textAnchor="middle"
              className={`${styles.keyLabel} ${styles.equalsLabel}`}
            >
              =
            </text>
          </g>
          <path d="M145 431H414" className={styles.rule} />
          <Decor slot="gst.calculator" />
        </g>

        {[
          { id: "sales", x: 91, y: 182 },
          { id: "expenses", x: 440, y: 299 },
        ].map(({ id, x, y }) => (
          <g key={id} className={styles.slip} data-gst-slip={id}>
            <g transform={`translate(${x} ${y})`}>
              <path d="M0 0H25L34 9V45H0Z" className={styles.paper} />
              <path d="M25 0V9H34M7 20H27M7 27H25M7 34H19" className={styles.rule} />
            </g>
          </g>
        ))}
      </svg>
    </GstHeroAnimator>
  );
}
