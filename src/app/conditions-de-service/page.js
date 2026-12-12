import LegalPage from "@/components/legal/LegalPage";
import { termsFr as doc } from "@/data/legal/conditions-de-service";

const LANGUAGES = [
  { lang: "en-CA", label: "English", href: "/terms-of-service" },
  { lang: "fr-CA", label: "Français", href: "/conditions-de-service" },
];

export const metadata = {
  title: "Conditions de service | Wado Tax Services",
  description:
    "Wado Tax Services helps individuals and businesses in Canada with personal tax returns, business taxes, GST/HST filing, bookkeeping, CRA support, and reliable tax consulting.",
  alternates: {
    canonical: "/conditions-de-service",
    languages: { "en-CA": "/terms-of-service", "fr-CA": "/conditions-de-service" },
  },
};

export default function Page() {
  return <LegalPage doc={doc} languages={LANGUAGES} />;
}
