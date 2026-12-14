import { Decor } from "@/components/seasonal/Seasonal";
import { useCopy } from "@/i18n/copy";
import { ArrowUpRight } from "lucide-react";
import HeroAnimator from "./HeroAnimator";
import HeroRibbon from "./HeroRibbon";
import PeopleScene from "./PeopleScene";
import { BOOKING, WHATSAPP } from "./content";
import styles from "./Hero.module.css";

function ButtonLabel({ children, badge = false }) {
  return (
    <span className={styles.buttonLabel}>
      {[false, true].map((duplicate) => (
        <span
          key={String(duplicate)}
          className={styles.buttonRow}
          aria-hidden={duplicate || undefined}
        >
          <span>{children}</span>
          <span className={badge ? styles.buttonIcon : styles.plainIcon}>
            <ArrowUpRight size={17} aria-hidden="true" />
          </span>
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const copy = useCopy();

  return (
    <HeroAnimator className={styles.hero}>
      <Decor slot="home.sky" />
      <section aria-labelledby="hero-title" className={styles.intro}>
        <div className={styles.headlineWrap}>
          <h1 id="hero-title" className={styles.heading}>
            <Decor slot="home.title" />
            <span className={styles.line}>
              <span data-hero-line>{copy("Taxes, but")}</span>
            </span>
            <span className={styles.line}>
              <span data-hero-line>{copy("make it calm.")}</span>
            </span>
          </h1>
          <div className={styles.tags}>
            <span data-hero-tag className={`${styles.tag} ${styles.tagTax}`}>
              {copy("Personal & business tax")}
            </span>
            <span data-hero-tag className={`${styles.tag} ${styles.tagToronto}`}>
              {copy("Toronto based")}
            </span>
            <span data-hero-tag className={`${styles.tag} ${styles.tagAreas}`}>
              {copy("Ontario & Quebec")}
            </span>
          </div>
        </div>
        <p data-hero-copy className={styles.description}>
          {copy("A real team for your personal, business, and corporate taxes.")}
          <br className={styles.desktopBreak} />{" "}
          {copy("We’ll help you make sense of what comes next.")}
        </p>
        <div data-hero-actions className={styles.actions}>
          <a
            href={BOOKING}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.booking}
            aria-label={copy("Book an appointment (opens in a new tab)")}
          >
            <ButtonLabel badge>{copy("Book an appointment")}</ButtonLabel>
          </a>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.whatsapp}
            aria-label={copy("WhatsApp us (opens in a new tab)")}
          >
            <ButtonLabel>{copy("WhatsApp us")}</ButtonLabel>
          </a>
        </div>
      </section>

      <div data-hero-scene className={styles.scene}>
        <div className={styles.sceneArt}>
          <PeopleScene />
        </div>
      </div>
      <HeroRibbon />
    </HeroAnimator>
  );
}
