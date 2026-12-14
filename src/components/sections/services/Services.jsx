import { Decor } from "@/components/seasonal/Seasonal";
import { useCopy } from "@/i18n/copy";
import { ArrowUpRight } from "lucide-react";
import { BOOKING } from "@/components/sections/hero/content";
import ServiceIcon from "./ServiceIcon";
import ServicesAnimator from "./ServicesAnimator";
import {
  SERVICES,
  SERVICES_CALLOUT,
  SERVICES_HEADING,
  SERVICES_INTRO,
  SERVICES_MORE,
} from "./content";
import styles from "./Services.module.css";

export default function Services({ services = SERVICES }) {
  const copy = useCopy();

  return (
    <section id="services" aria-labelledby="services-title" className={styles.section}>
      <ServicesAnimator className={styles.wrapper}>
        <header className={styles.head}>
          <div>
            <p data-services-reveal className={styles.eyebrow}>
              {copy(SERVICES_HEADING).eyebrow}
            </p>
            <h2 data-services-reveal id="services-title" className={styles.heading}>
              {copy(SERVICES_HEADING).title}
            </h2>
          </div>
          <div className={styles.intro}>
            <p data-services-reveal className={styles.lead}>
              {copy(SERVICES_INTRO).lead[0]}
              <span className={styles.leadText}>
                {copy(SERVICES_INTRO).lead[1]}
                <span data-services-mark aria-hidden="true" className={styles.leadMark} />
              </span>
              {copy(SERVICES_INTRO).lead[2]}
            </p>
            <p data-services-reveal className={styles.body}>
              {copy(SERVICES_INTRO).body}
            </p>
          </div>
        </header>

        <ul className={styles.grid}>
          {copy(services).map((service) => (
            <li key={service.icon} data-services-card className={styles.card}>
              <ServiceIcon name={service.icon} />
              <h3 className={styles.title}>
                <span className={styles.titleText}>{service.title}</span>
                <span data-services-mark aria-hidden="true" className={styles.titleMark} />
              </h3>
              <p className={styles.text}>{service.body}</p>
              <a
                href={service.href}
                className={styles.more}
                aria-label={`${copy("Learn more about")} ${service.title}`}
              >
                {copy("Learn more")}
                <ArrowUpRight aria-hidden="true" className={styles.moreIcon} strokeWidth={1.75} />
              </a>
            </li>
          ))}
        </ul>

        <div data-services-callout className={styles.callout}>
          <Decor slot="home.service" />
          <p className={styles.calloutText}>{copy(SERVICES_CALLOUT).text}</p>
          <a href={BOOKING} target="_blank" rel="noopener noreferrer" className={styles.cta}>
            {copy(SERVICES_CALLOUT).cta}
            <span className="sr-only"> {copy("(opens in a new tab)")}</span>
          </a>
        </div>

        <p data-services-reveal className={styles.moreLine}>
          {copy(SERVICES_MORE).prefix}{" "}
          <a href={copy(SERVICES_MORE).href}>{copy(SERVICES_MORE).label}</a>
        </p>
      </ServicesAnimator>
    </section>
  );
}
