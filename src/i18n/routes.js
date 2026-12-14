export const languages = { en: "English", fr: "Français" };
export const locales = Object.keys(languages);
const legal = {
  "/privacy-policy": "/politique-de-confidentialite",
  "/terms-of-service": "/conditions-de-service",
};
export function englishPath(path) {
  return (
    Object.keys(legal).find((key) => legal[key] === path) ||
    path.replace(/^\/(en|fr)(?=\/|$)/, "") ||
    "/"
  );
}
export function localPath(path, locale) {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const [raw, hash] = path.split("#");
  const base = englishPath(raw);
  const target =
    locale === "en"
      ? base
      : locale === "fr" && legal[base]
        ? legal[base]
        : "/" + locale + (base === "/" ? "" : base);
  return target + (hash ? "#" + hash : "");
}
export function seo(path, locale, title, description) {
  return {
    title,
    description,
    alternates: {
      canonical: localPath(path, locale),
      languages: {
        "en-CA": localPath(path, "en"),
        "fr-CA": localPath(path, "fr"),
        "x-default": localPath(path, "en"),
      },
    },
  };
}
