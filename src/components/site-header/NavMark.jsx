import styles from "./SiteHeader.module.css";

// Original hand-drawn underline (two loose pen passes), shared by every
// top-bar link so the hover effect is the same for each. Decorative only.
const PATHS = ["M3 9.5C20 4.5 37 12.5 57 7.5S95 4 117 8.5", "M12 14C36 9.5 69 14.5 106 10.5"];

export default function NavMark() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 120 18"
      preserveAspectRatio="none"
      className={styles.mark}
    >
      {PATHS.map((d) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke="currentColor"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}
