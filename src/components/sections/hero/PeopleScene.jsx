import { Decor } from "@/components/seasonal/Seasonal";
import { useCopy } from "@/i18n/copy";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import PeopleSceneAnimator from "./PeopleSceneAnimator";
import styles from "./PeopleScene.module.css";

const STROKE = {
  stroke: "var(--primary)",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
const PAPER = "var(--background)";
const YELLOW = "var(--accent)";

/** Original decorative glyphs, with the same simple outlines as the people artwork. */
function FinanceSymbol({ kind }) {
  let drawing;
  switch (kind) {
    case "note":
      drawing = (
        <>
          <rect x="7" y="15" width="50" height="34" rx="3" fill={PAPER} {...STROKE} />
          <path d="M12 20H52V44H12Z" fill="none" {...STROKE} strokeWidth="1" />
          <circle cx="32" cy="32" r="9" fill={YELLOW} {...STROKE} />
          <path d="M17 29V35M47 29V35M32 26V38" {...STROKE} />
        </>
      );
      break;
    case "purse":
      drawing = (
        <>
          <path d="M22 22V18C22 6 42 6 42 18V22" fill="none" {...STROKE} />
          <path d="M18 22H46L54 46C57 61 7 61 10 46Z" fill={YELLOW} {...STROKE} />
          <path d="M16 22H48M28 19H36" fill="none" {...STROKE} />
          <circle cx="32" cy="38" r="3" fill={PAPER} {...STROKE} />
        </>
      );
      break;
    case "receipt":
      drawing = (
        <>
          <path
            d="M15 6L20 9L25 6L30 9L35 6L40 9L45 6L49 10V57L44 54L39 57L34 54L29 57L24 54L19 57L15 54Z"
            fill={PAPER}
            {...STROKE}
          />
          <path d="M22 18H41M22 25H36M22 32H40" fill="none" {...STROKE} strokeWidth="1.5" />
          <circle cx="35" cy="43" r="8" fill={YELLOW} {...STROKE} />
          <path d="M31 43L34 46L40 39" fill="none" {...STROKE} />
        </>
      );
      break;
    case "calculator":
      drawing = (
        <>
          <rect x="14" y="5" width="36" height="54" rx="6" fill={PAPER} {...STROKE} />
          <rect
            x="20"
            y="12"
            width="24"
            height="12"
            rx="2"
            fill="var(--background-alt)"
            {...STROKE}
          />
          {[0, 1, 2].map((row) =>
            [0, 1, 2].map((column) => (
              <rect
                key={`${row}-${column}`}
                x={21 + column * 9}
                y={31 + row * 8}
                width="4"
                height="4"
                rx="1"
                fill={column === 2 ? YELLOW : "var(--primary)"}
              />
            )),
          )}
        </>
      );
      break;
    case "coins":
      drawing = (
        <>
          {[45, 37, 29].map((y) => (
            <ellipse key={y} cx="24" cy={y} rx="17" ry="7" fill={YELLOW} {...STROKE} />
          ))}
          <circle cx="43" cy="24" r="13" fill={YELLOW} {...STROKE} />
          <path d="M43 17V31M39 20C47 15 49 25 42 24C35 23 39 32 47 28" fill="none" {...STROKE} />
        </>
      );
      break;
    case "growth":
      drawing = (
        <>
          <path d="M20 41H44L41 58H23Z" fill={YELLOW} {...STROKE} />
          <path d="M32 43V20" fill="none" {...STROKE} />
          <path
            d="M32 28C15 29 10 17 12 12C26 12 31 17 32 28ZM32 25C49 27 55 15 52 10C38 11 33 16 32 25Z"
            fill="var(--background-alt)"
            {...STROKE}
          />
        </>
      );
      break;
    default:
      return null;
  }
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      {drawing}
    </svg>
  );
}

const SYMBOLS = ["note", "purse", "receipt", "calculator", "coins", "growth"];

export default function PeopleScene() {
  const copy = useCopy();

  return (
    <PeopleSceneAnimator className={styles.stage}>
      <div className={styles.peopleAnchor}>
        <Decor slot="home.west" />
        <Decor slot="home.east" />
        <Decor slot="home.ground" />
        <Decor slot="home.friend" />
        <div data-people-parallax>
          <div data-people-float>
            <div data-people-reveal className={styles.peopleArtwork}>
              <Image
                src="/illustrations/wado-people-v3.png"
                width={2172}
                height={724}
                sizes="(max-width: 767px) calc(100vw - 44px), (max-width: 1437px) 64vw, 920px"
                alt={copy(
                  "Four illustrated people of different generations, in Wado’s navy and yellow.",
                )}
                preload
                draggable={false}
              />
            </div>
          </div>
        </div>
      </div>
      {SYMBOLS.map((kind) => (
        <span key={kind} className={`${styles.symbol} ${styles[kind]}`} aria-hidden="true">
          <span data-people-symbol-motion className={styles.symbolMotion}>
            <span data-people-symbol-reveal className={styles.symbolReveal}>
              <FinanceSymbol kind={kind} />
            </span>
          </span>
        </span>
      ))}
      <button
        type="button"
        data-people-pause
        aria-pressed="false"
        aria-label={copy("Pause illustration")}
        title={copy("Pause illustration")}
        className={styles.pause}
      >
        <Pause className={styles.pauseIcon} aria-hidden="true" size={15} />
        <Play className={styles.playIcon} aria-hidden="true" size={15} />
      </button>
    </PeopleSceneAnimator>
  );
}
