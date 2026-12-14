"use client";

import { useId } from "react";
import { artwork } from "./themes.mjs";
import styles from "./gestures.module.css";

// Optional gesture study. Only the contours of isolated parts are masks.
// All visible pixels come from the same unmodified, browser-cached WebP.
const parts = {
  santaWave: { path: "M0 365H85Q167 364 169 438L173 490H0Z", pivot: "26% 88%" },
  snowmanWave: { path: "M0 246H110L128 321L138 347L131 369H0Z", pivot: "25% 56%" },
  blink: { path: "M182 175H235V205H182Z M255 177H310V210H255Z", pivot: "48% 32%" },
  scarf: { path: "M297 478L406 447L422 485L300 521Z", pivot: "69% 74%" },
};

export default function Gestures({ name, src, effects }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const { width, height } = artwork[name];
  const keys = (name === "santa" ? ["santaWave"] : ["snowmanWave", "blink", "scarf"]).filter(
    (key) => effects[key],
  );
  const scale = `scale(${1 / width} ${1 / height})`;
  const cut = keys.map((key) => parts[key].path).join(" ");
  const clip = (key) => "url(#" + id + key + ")";
  return (
    <>
      <svg className={styles.defs} width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id={id + "still"} clipPathUnits="objectBoundingBox">
            <path transform={scale} clipRule="evenodd" d={`M0 0H${width}V${height}H0Z ${cut}`} />
          </clipPath>
          {keys.map((key) => (
            <clipPath key={key} id={id + key} clipPathUnits="objectBoundingBox">
              <path transform={scale} d={parts[key].path} />
            </clipPath>
          ))}
        </defs>
      </svg>
      <span
        className={styles.layers}
        style={{ "--source": "url(" + src + ")", "--still": clip("still") }}
      >
        {keys.map((key) => (
          <span
            key={key}
            className={styles[key]}
            style={{ "--part": clip(key), transformOrigin: parts[key].pivot }}
          />
        ))}
      </span>
    </>
  );
}
