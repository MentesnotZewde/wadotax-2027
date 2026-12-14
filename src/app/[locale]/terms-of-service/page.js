import { seo } from "@/i18n/routes";
import { setRequestLocale } from "next-intl/server";
import { termsFr as french } from "@/data/legal/conditions-de-service";
import LegalPage from "@/components/legal/LegalPage";
import { termsEn as doc } from "@/data/legal/terms-of-service";

const LANGUAGES = [
  { lang: "en-CA", label: "English", href: "/terms-of-service" },
  { lang: "fr-CA", label: "Français", href: "/conditions-de-service" },
];

const english = {
  title: "Terms of Service | Wado Tax Services",
  description:
    "Wado Tax Services helps individuals and businesses in Canada with personal tax returns, business taxes, GST/HST filing, bookkeeping, CRA support, and reliable tax consulting.",
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return seo(
    "/terms-of-service",
    locale,
    ...(locale === "fr"
      ? [
          "Conditions de service | Wado Tax Services",
          "Conditions applicables aux services fiscaux et comptables de WadoTax.",
        ]
      : [english.title, english.description]),
  );
}
export default async function Page({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <LegalPage doc={locale === "fr" ? french : doc} languages={LANGUAGES} />;
}
