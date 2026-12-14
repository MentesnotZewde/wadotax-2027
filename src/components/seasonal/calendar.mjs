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
    santaWave: false,
    snowmanWave: false,
    blink: false,
    scarf: false,
  },
  disabledSlots: [],
};

// Inclusive, in priority order. Use full YYYY-MM-DD pairs for approved annual
// Ramadan and Ethiopian New Year dates. Neither is inferred from the visitor's clock.
export const schedule = [
  ["12-31", "01-01", "new-year"],
  ["12-01", "12-25", "christmas"],
  // Inclusive month/day comparison covers the 29th only in leap years.
  ["12-26", "02-29", "winter"],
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
