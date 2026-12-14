import { useLocale } from "next-intl";
import ui from "./ui-fr.json";
import common from "./common-fr.json";
import { localPath } from "./routes";

const french = { ...ui, ...common };
export function translate(value, dictionary = french) {
  if (typeof value === "string") {
    if (
      /^\/(#|our-services\/|about-us|blog|contact-us|privacy-policy|terms-of-service|$)/.test(value)
    )
      return localPath(value, "fr");
    return Object.hasOwn(dictionary, value) ? dictionary[value] : value;
  }
  if (Array.isArray(value)) return value.map((item) => translate(item, dictionary));
  if (
    value &&
    typeof value === "object" &&
    Object.getPrototypeOf(value) === Object.prototype &&
    !value.$$typeof
  ) {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, translate(item, dictionary)]),
    );
  }
  return value;
}
const english = (value) => value;
const fr = (value) => translate(value);
export function useCopy() {
  return useLocale() === "fr" ? fr : english;
}
