import { seo } from "@/i18n/routes";
import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/sections/hero/Hero";
import HowWeWork from "@/components/sections/how-we-work/HowWeWork";
import Services from "@/components/sections/services/Services";
import WadoTaxExperience from "@/components/sections/wadotax-experience/WadoTaxExperience";
import WadoTaxEcosystem from "@/components/sections/ecosystem/WadoTaxEcosystem";
import WhoWeHelp from "@/components/sections/who-we-help/WhoWeHelp";
import Testimonials from "@/components/home/Testimonials";
import Faq from "@/components/home/Faq";

const english = {
  // The old site's title and description, kept for its search rankings.
  title: "Tax Filing & Tax Consultant Services in Canada | Wado Tax Services",
  description:
    "Wado Tax Services provides personal tax filing, business taxes, GST/HST, bookkeeping, and CRA support across Canada. Book a consultation with our tax experts today.",
};
export async function generateMetadata({ params }) {
  const { locale } = await params;
  return seo(
    "/",
    locale,
    ...(locale === "fr"
      ? [
          "Services fiscaux à Toronto et en ligne | Wado Tax Services",
          "Déclarations de revenus, tenue de livres et aide avec l’ARC pour les particuliers et les entreprises au Canada.",
        ]
      : [english.title, english.description]),
  );
}
export default async function Page({ params }) {
  setRequestLocale((await params).locale);
  return <Home />;
}
function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Services />
      <WhoWeHelp />
      <HowWeWork />
      <WadoTaxExperience />
      <WadoTaxEcosystem />
      <Testimonials />
      <Faq />
    </main>
  );
}
