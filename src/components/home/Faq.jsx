import { useCopy } from "@/i18n/copy";
import { faqs } from "@/data/faq";
import FaqAccordion from "./FaqAccordion";
import FaqIllustration from "./FaqIllustration";
import styles from "./Faq.module.css";

export default function Faq() {
  const copy = useCopy();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy(faqs).map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <section id="faq" data-faq aria-labelledby="faq-title" className={styles.section}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className={styles.layout}>
        <div data-faq-sticky className={styles.intro}>
          <header>
            <p className={styles.eyebrow}>{copy("Frequently asked questions")}</p>
            <h2 id="faq-title" className={styles.heading}>
              {copy("Things you might ask")}
            </h2>
          </header>
          <FaqIllustration className={styles.illustration} />
        </div>
        <FaqAccordion items={copy(faqs)} />
      </div>
      <noscript>
        <style>{`[data-faq-answer] { display: flex !important; height: auto !important; opacity: 1 !important; transform: none !important; } [data-faq-question] { width: 100% !important; }`}</style>
      </noscript>
    </section>
  );
}
