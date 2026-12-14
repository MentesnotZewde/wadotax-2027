import { useCopy } from "@/i18n/copy";
import { WHATSAPP } from "@/components/sections/hero/content";
import ExperienceStory from "./ExperienceStory";
import { EXPERIENCE_CTA, EXPERIENCE_HEADING, EXPERIENCE_NOTE } from "./content";
import styles from "./WadoTaxExperience.module.css";

/**
 * "The WadoTax experience": an interactive six-scene story of how a tax file
 * moves from first message to a return ready for review. Heading and copy are
 * server-rendered; the stage and controls are one small client component.
 */
export default function WadoTaxExperience() {
  const copy = useCopy();

  const { eyebrow, title, description } = copy(EXPERIENCE_HEADING);
  return (
    <section id="experience" aria-labelledby="experience-title" className={styles.section}>
      <div className={styles.wrapper}>
        <header className={styles.head}>
          <div>
            <p className={styles.eyebrow}>{eyebrow}</p>
            <h2 id="experience-title" className={styles.heading}>
              {title[0]}{" "}
              <span className={styles.headingAccent}>
                {title[1]}
                <span aria-hidden="true" className={styles.headingMark} />
              </span>
            </h2>
          </div>
          <p className={styles.description}>{description}</p>
        </header>

        <ExperienceStory ctaHref={WHATSAPP} ctaLabel={copy(EXPERIENCE_CTA)} />

        <p className={styles.note}>{copy(EXPERIENCE_NOTE)}</p>
      </div>
    </section>
  );
}
