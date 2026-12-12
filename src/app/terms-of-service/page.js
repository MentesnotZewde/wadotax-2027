import LegalPage from "@/components/legal/LegalPage";
import { termsEn as doc } from "@/data/legal/terms-of-service";

const LANGUAGES = [
  { lang: "en-CA", label: "English", href: "/terms-of-service" },
  { lang: "fr-CA", label: "Français", href: "/conditions-de-service" },
];

export const metadata = {
  title: "Terms of Service | Wado Tax Services",
  description:
    "Wado Tax Services helps individuals and businesses in Canada with personal tax returns, business taxes, GST/HST filing, bookkeeping, CRA support, and reliable tax consulting.",
  alternates: {
    canonical: "/terms-of-service",
    languages: { "en-CA": "/terms-of-service", "fr-CA": "/conditions-de-service" },
  },
};

export default function Page() {
  return <LegalPage doc={doc} languages={LANGUAGES} />;
}
