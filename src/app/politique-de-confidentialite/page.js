import LegalPage from "@/components/legal/LegalPage";
import { privacyFr as doc } from "@/data/legal/politique-de-confidentialite";

const LANGUAGES = [
  { lang: "en-CA", label: "English", href: "/privacy-policy" },
  { lang: "fr-CA", label: "Français", href: "/politique-de-confidentialite" },
];

export const metadata = {
  title: "Politique de confidentialité | Wado Tax Services",
  description:
    "Wado Tax Services helps individuals and businesses in Canada with personal tax returns, business taxes, GST/HST filing, bookkeeping, CRA support, and reliable tax consulting.",
  alternates: {
    canonical: "/politique-de-confidentialite",
    languages: { "en-CA": "/privacy-policy", "fr-CA": "/politique-de-confidentialite" },
  },
};

export default function Page() {
  return <LegalPage doc={doc} languages={LANGUAGES} />;
}
