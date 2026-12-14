import { useCopy } from "@/i18n/copy";
import { Decor } from "@/components/seasonal/Seasonal";
import { BOOKING } from "@/components/sections/hero/content";
import styles from "./SiteHeader.module.css";

/**
 * "Book an Appointment" button with a hover word swap: "Book" is struck
 * through and "Grab" pops in above it. The swap word is decorative, so the
 * accessible name stays "Book an Appointment".
 */
export default function NavCta({ className = "", visible = true }) {
  const copy = useCopy();

  return (
    <a
      href={BOOKING}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.cta} ${className}`}
    >
      <span className={styles.swap}>
        <span className={styles.swapWord}>{copy("Book")}</span>
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 60 12"
          preserveAspectRatio="none"
          className={styles.strike}
        >
          <path
            d="M2 8C14 5 30 7 44 4.5S55 4 58 5"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span aria-hidden="true" className={styles.swapAlt}>
          {copy("Grab")}
        </span>
      </span>{" "}
      {copy("an Appointment")}
      <span className="sr-only"> {copy("(opens in a new tab)")}</span>
      {visible && <Decor slot="nav.booking" />}
    </a>
  );
}
