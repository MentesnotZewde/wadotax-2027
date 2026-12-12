import { BRANDS } from "./brands";

/**
 * A locally stored brand mark (Simple Icons path data, official colour).
 * Decorative: the tile supplies the accessible name.
 */
export default function BrandIcon({ brand, className }) {
  const mark = BRANDS[brand];
  if (!mark) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={mark.hex}
      aria-hidden="true"
      focusable="false"
    >
      <path d={mark.path} />
    </svg>
  );
}

// Logos that already spell the name: no caption needed under them.
export const WORDMARKS = new Set(["uber", "lyft", "ubereats"]);

export const brandTitle = (brand) => BRANDS[brand]?.title ?? brand;
