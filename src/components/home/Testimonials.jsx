import { useCopy } from "@/i18n/copy";
import Image from "next/image";
import { testimonials, testimonialSummary } from "@/data/testimonials";
import Stars from "./Stars";
import TestimonialsDeck from "./TestimonialsDeck";
import styles from "./Testimonials.module.css";

export default function Testimonials() {
  const copy = useCopy();

  const { rating, ratingLabel, customers, customersLabel } = testimonialSummary;
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className={styles.section}>
      <div className={styles.layout}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>{copy("Testimonials")}</p>
            <h2 id="testimonials-title" className={styles.heading}>
              {copy("Apparently, they like us")}
            </h2>
          </div>

          <div className={styles.summary}>
            <ul className={styles.faces} aria-label={copy("Some of our reviewers")}>
              {testimonials.map((item) => (
                <li key={item.id}>
                  <Image src={item.photo} width={44} height={44} alt={item.name} sizes="44px" />
                </li>
              ))}
            </ul>
            <dl className={styles.stats}>
              <div>
                <dt className={styles.statLabel}>{copy(ratingLabel)}</dt>
                <dd className={styles.statValue}>
                  {rating}
                  <span>/5</span>
                </dd>
                <dd>
                  <Stars rating={5} className={styles.summaryStars} />
                </dd>
              </div>
              <div>
                <dt className={styles.statLabel}>{copy(customersLabel)}</dt>
                <dd className={styles.statValue}>{customers}</dd>
              </div>
            </dl>
          </div>
        </header>
        <TestimonialsDeck items={testimonials} />
      </div>
    </section>
  );
}
