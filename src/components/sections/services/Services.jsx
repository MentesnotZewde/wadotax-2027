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
  return (
    <section id="services" aria-labelledby="services-title" className={styles.section}>
      <ServicesAnimator className={styles.wrapper}>
        <header className={styles.head}>
          <div>
            <p data-services-reveal className={styles.eyebrow}>
              {SERVICES_HEADING.eyebrow}
            </p>
            <h2 data-services-reveal id="services-title" className={styles.heading}>
              {SERVICES_HEADING.title}
            </h2>
          </div>
          <div className={styles.intro}>
            <p data-services-reveal className={styles.lead}>
              {SERVICES_INTRO.lead[0]}
              <span className={styles.leadText}>
                {SERVICES_INTRO.lead[1]}
                <span data-services-mark aria-hidden="true" className={styles.leadMark} />
              </span>
              {SERVICES_INTRO.lead[2]}
            </p>
            <p data-services-reveal className={styles.body}>
              {SERVICES_INTRO.body}
            </p>
          </div>
        </header>

        <ul className={styles.grid}>
          {services.map((service) => (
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
                aria-label={`Learn more about ${service.title}`}
              >
                Learn more
                <ArrowUpRight aria-hidden="true" className={styles.moreIcon} strokeWidth={1.75} />
              </a>
            </li>
          ))}
        </ul>

        <div data-services-callout className={styles.callout}>
          <p className={styles.calloutText}>{SERVICES_CALLOUT.text}</p>
          <a href={BOOKING} target="_blank" rel="noopener noreferrer" className={styles.cta}>
            {SERVICES_CALLOUT.cta}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        <p data-services-reveal className={styles.moreLine}>
          {SERVICES_MORE.prefix} <a href={SERVICES_MORE.href}>{SERVICES_MORE.label}</a>
        </p>
      </ServicesAnimator>
    </section>
  );
}
