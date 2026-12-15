import { artwork, themes, positions } from "./themes.mjs";

export const settings = {
  enabled: true,
  snow: 1,
  speed: 1,
  // The supplied v2 art direction keeps the characters still after Santa's entrance.
  effects: {
    drift: true,
    settle: true,
    swing: true,
    peek: true,
    invite: true,
    twinkle: true,
    santaWave: false,
    snowmanWave: false,
    blink: false,
    scarf: false,
  },
  disabledSlots: [],
};

// Inclusive, in priority order. Use full YYYY-MM-DD pairs for approved annual
// Ramadan and Ethiopian New Year dates. Neither is inferred from the visitor's clock.
// Christmas runs December 1 to January 31 (owner request 2026-12-14), with
// New Year taking priority on December 31 and January 1.
export const schedule = [
  ["12-31", "01-01", "new-year"],
  ["12-01", "01-31", "christmas"],
  // Meteorological winter in Toronto. 02-29 includes the entire last day of
  // February every year. The holiday themes above also include the winter sky.
  ["12-01", "02-29", "winter"],
];

const toronto = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Toronto",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function seasonAt(date = new Date(), ranges = schedule) {
  const { year, month, day } = Object.fromEntries(
    toronto.formatToParts(date).map(({ type, value }) => [type, value]),
  );
  const md = month + "-" + day;
  for (const [start, end, key] of ranges) {
    const current = start.length === 5 ? md : year + "-" + md;
    if (start <= end ? current >= start && current <= end : current >= start || current <= end)
      return key;
  }
  return "none";
}

export function selectSeason(automatic, preview, development) {
  return development && (preview === "none" || Object.hasOwn(themes, preview))
    ? preview
    : automatic;
}

export function asset(season, slot, disabled = settings.disabledSlots) {
  if (!Object.hasOwn(positions, slot) || disabled.includes(slot)) return null;
  return themes[season]?.[slot] ?? null;
}

export function fileFor(name) {
  return artwork[name]?.file ?? null;
}
