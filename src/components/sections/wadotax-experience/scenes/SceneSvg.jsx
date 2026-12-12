import s from "./Scenes.module.css";

/**
 * Scene canvas. Desktop shows the full 640 × 460 composition; phones zoom
 * into the central area (the stage turns square) so text stays legible.
 */
export default function SceneSvg({ compact, label, mobileBox = "90 0 460 460", children }) {
  return (
    <svg
      viewBox={compact ? mobileBox : "0 0 640 460"}
      className={s.svg}
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid meet"
    >
      {children}
    </svg>
  );
}
