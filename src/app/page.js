import Hero from "@/components/sections/hero/Hero";
import HowWeWork from "@/components/sections/how-we-work/HowWeWork";
import Services from "@/components/sections/services/Services";
import WadoTaxExperience from "@/components/sections/wadotax-experience/WadoTaxExperience";
import WadoTaxEcosystem from "@/components/sections/ecosystem/WadoTaxEcosystem";
import WhoWeHelp from "@/components/sections/who-we-help/WhoWeHelp";
import Testimonials from "@/components/home/Testimonials";
import Faq from "@/components/home/Faq";

export default function Home() {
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
