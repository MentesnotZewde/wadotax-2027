import { seo } from "@/i18n/routes";
import { setRequestLocale } from "next-intl/server";
import { privacyFr as french } from "@/data/legal/politique-de-confidentialite";
import LegalPage from "@/components/legal/LegalPage";
import { privacyEn as doc } from "@/data/legal/privacy-policy";

const LANGUAGES = [
  { lang: "en-CA", label: "English", href: "/privacy-policy" },
  { lang: "fr-CA", label: "Français", href: "/politique-de-confidentialite" },
];

const english = {
  title: "Privacy Policy | Wado Tax Services",
  description:
    "Wado Tax Services helps individuals and businesses in Canada with personal tax returns, business taxes, GST/HST filing, bookkeeping, CRA support, and reliable tax consulting.",
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return seo(
    "/privacy-policy",
    locale,
    ...(locale === "fr"
      ? [
          "Politique de confidentialité | Wado Tax Services",
          "Comment WadoTax recueille, utilise et protège vos renseignements personnels.",
        ]
      : [english.title, english.description]),
  );
}
export default async function Page({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <LegalPage doc={locale === "fr" ? french : doc} languages={LANGUAGES} />;
}
