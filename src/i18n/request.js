import { getRequestConfig } from "next-intl/server";
import { locales } from "./routes";
export default getRequestConfig(async ({ requestLocale }) => {
  const locale = await requestLocale;
  return {
    locale: locales.includes(locale) ? locale : "en",
    messages: {},
    timeZone: "America/Toronto",
  };
});
