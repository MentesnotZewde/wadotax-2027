"use client";

import { useState } from "react";
import { RotateCcw, SlidersHorizontal, X } from "lucide-react";
import { themes, positions } from "./themes.mjs";
import styles from "./preview.module.css";

const effectNames = {
  drift: "Snowfall",
  settle: "Hat and accent entrance",
  swing: "Ornament sway",
  peek: "Santa entrance",
  invite: "Santa’s booking gesture",
  twinkle: "Garland lights",
  santaWave: "Santa wave",
  snowmanWave: "Snowman wave",
  blink: "Snowman blink",
  scarf: "Scarf fringe",
};

export default function Preview({ season, choose, options, change, hidden, hide }) {
  const [open, setOpen] = useState(false);
  const patch = (part) => change((current) => ({ ...current, ...part }));
  const { speed, snow, disabledSlots, effects } = options;
  return (
    <aside
      className={styles.panel}
      aria-label="Seasonal preview"
      lang="en"
      data-season-tools=""
      data-lenis-prevent=""
    >
      {open && (
        <div
          className={styles.box}
          id="season-controls"
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
          }}
        >
          <h2>Seasonal preview</h2>
          <label>
            Season
            <select value={season} onChange={(event) => choose(event.target.value)}>
              <option value="auto">Use Toronto date</option>
              {Object.keys(themes).map((key) => (
                <option key={key} value={key}>
                  {key.replaceAll("-", " ")}
                </option>
              ))}
              <option value="none">None</option>
            </select>
          </label>
          <label>
            Snow intensity · {Math.round(snow * 100)}%
            <input
              type="range"
              min="0"
              max="2"
              step=".25"
              value={snow}
              onChange={(e) => patch({ snow: e.target.valueAsNumber })}
            />
          </label>
          <label>
            Animation speed · {speed}×
            <input
              type="range"
              min=".25"
              max="2"
              step=".25"
              value={speed}
              onChange={(e) => patch({ speed: e.target.valueAsNumber })}
            />
          </label>
          <details>
            <summary>Decoration positions</summary>
            {Object.keys(themes[season] || {}).map((slot) => (
              <label key={slot}>
                <input
                  type="checkbox"
                  checked={!disabledSlots.includes(slot)}
                  onChange={(e) =>
                    patch({
                      disabledSlots: e.target.checked
                        ? disabledSlots.filter((s) => s !== slot)
                        : [...disabledSlots, slot],
                    })
                  }
                />
                {positions[slot].label}
              </label>
            ))}
          </details>
          <details>
            <summary>Motion and gestures</summary>
            {Object.entries(effectNames).map(([key, label]) => (
              <label key={key}>
                <input
                  type="checkbox"
                  checked={effects[key]}
                  onChange={(e) => patch({ effects: { ...effects, [key]: e.target.checked } })}
                />
                {label}
              </label>
            ))}
          </details>
          <p className={styles.reduced}>Your device’s reduced motion setting is on.</p>
          <button
            className={styles.replay}
            type="button"
            onClick={() => patch({ replay: options.replay + 1 })}
          >
            <RotateCcw size={15} aria-hidden="true" />
            Replay animation
          </button>
          <label>
            <input type="checkbox" checked={hidden} onChange={(e) => hide(e.target.checked)} />
            Disable all decorations
          </label>
          <small>Alt + Shift + S hides these tools.</small>
        </div>
      )}
      <button
        className={styles.toggle}
        type="button"
        aria-expanded={open}
        aria-label={open ? "Close seasonal preview" : "Open seasonal preview"}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={18} /> : <SlidersHorizontal size={18} />}
      </button>
    </aside>
  );
}
