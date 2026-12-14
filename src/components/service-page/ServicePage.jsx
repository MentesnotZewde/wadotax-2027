import { Decor } from "@/components/seasonal/Seasonal";
import { useCopy } from "@/i18n/copy";
import Link from "next/link";
import { ArrowRight, CalendarClock, Check } from "lucide-react";
import { SERVICE_CTA } from "@/data/service-pages";
import { FIT_ICONS, SERVICE_ICONS } from "./icons";
import CityHero from "./crowd/CityHero";
import BusinessHero from "./business-hero/BusinessHero";
import CorporateHero from "./corporate-hero/CorporateHero";
import DriveHero from "./drive-hero/DriveHero";
import CraHero from "./cra-hero/CraHero";
import GstHero from "./gst-hero/GstHero";
import { BookkeepingBinderAnimation } from "@/components/ui/bookkeeping-binder-animation";
import BusinessIncome from "./business-income/BusinessIncome";
import BookkeepingDesk from "./bookkeeping-desk/BookkeepingDesk";
import CorporateDesk from "./corporate-desk/CorporateDesk";
import DriveDesk from "./drive-desk/DriveDesk";
import ServiceMotion from "./ServiceMotion";
import ServiceReveal from "./ServiceReveal";
import FitScroll from "./FitScroll";
import RecordFolders from "./record-folders/RecordFolders";
import styles from "./ServicePage.module.css";

const pad = (n) => String(n).padStart(2, "0");

function Actions({ page, tone = "light" }) {
  const copy = useCopy();

  return (
    <div className={styles.actions} data-tone={tone}>
      <a href={page.start} target="_blank" rel="noopener noreferrer" className={styles.start}>
        <span className={styles.fill} aria-hidden="true" />
        <span className={styles.startLabel}>
          {copy(SERVICE_CTA).startLabel}
          <ArrowRight aria-hidden="true" size={18} />
        </span>
        <span className="sr-only"> {copy("(opens a form in a new tab)")}</span>
      </a>
      <a
        href={copy(SERVICE_CTA).book}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.book}
      >
        <CalendarClock aria-hidden="true" size={18} />
        {copy(SERVICE_CTA).bookLabel}
        <span className="sr-only"> {copy("(opens the booking page in a new tab)")}</span>
      </a>
    </div>
  );
}

/** Section heading pair used throughout the page. */
function Head({ eyebrow, title, lead, id }) {
  return (
    <div className={styles.head} data-reveal>
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <h2 id={id} className={styles.h2}>
        {title}
      </h2>
      {lead ? <p className={styles.lead}>{lead}</p> : null}
    </div>
  );
}

/** The same intro can follow the hero or the audience story, per page. */
function Intro({ page, graphic }) {
  return (
    <section className={styles.intro} aria-labelledby="intro-title">
      <div
        className={`${styles.wrap} ${styles.split}`}
        data-motion={page.motionIn === "intro" || undefined}
      >
        <div data-reveal>
          <h2 id="intro-title" className={styles.h2}>
            {page.intro.title}
          </h2>
          <p className={styles.tagline}>{page.intro.tagline}</p>
          {page.motionIn === "intro" ? (
            <>
              <Checklist items={page.intro.bullets} />
              {page.intro.note ? <p className={styles.note}>{page.intro.note}</p> : null}
            </>
          ) : null}
        </div>
        {graphic ?? (
          <div data-reveal>
            <Decor slot="service.checklist" />
            <Checklist items={page.intro.bullets} card />
            {page.intro.note ? <p className={styles.note}>{page.intro.note}</p> : null}
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * One service page. The copy comes verbatim from data/service-pages.js; this
 * component is the new design. Each page's motion graphic appears in the
 * section named by `page.motionIn`, so every page places it differently.
 */
export default function ServicePage({ page }) {
  const copy = useCopy();

  const motion = (where) => {
    if (page.motionIn !== where) return null;
    if (page.motion === "business") return <BusinessIncome />;
    if (page.motion === "corporate") return <CorporateDesk />;
    if (page.motion === "bookkeeping") return <BookkeepingDesk />;
    if (page.motion === "drive") return <DriveDesk />;
    return <ServiceMotion id={page.motion} title={page.hero.title} />;
  };
  const Emblem = SERVICE_ICONS[page.slug];
  const city = page.heroArt === "city";
  const business = page.heroArt === "business";
  const corporateMap = page.heroArt === "corporate-map";
  const bookkeepingBinders = page.heroArt === "bookkeeping-binders";
  const drivePhone = page.heroArt === "drive-phone";
  const craCorrespondence = page.heroArt === "cra-correspondence";
  const gstMachine = page.heroArt === "gst-machine";
  const introAfterFit = page.intro.placement === "after-fit";
  const showIncomeChecklist = page.handle?.layout === "checklist";
  const solo = city;

  return (
    <ServiceReveal className={styles.page} data-service={page.slug}>
      {/* Hero */}
      <section
        className={`${styles.hero} ${city ? styles.heroCity : ""} ${business ? styles.heroBusiness : ""}`}
        aria-labelledby="service-title"
      >
        <div className={`${styles.wrap} ${solo ? styles.heroSolo : styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <nav aria-label={copy("Breadcrumb")} className={styles.crumbs} data-reveal>
              <Link href={copy("/#services")}>Services</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{page.nav}</span>
            </nav>
            <h1 id="service-title" className={styles.h1} data-reveal>
              {page.hero.title}
            </h1>
            <p className={styles.heroLead} data-reveal>
              {page.hero.lead}
            </p>
            <div data-reveal>
              <Actions page={page} />
            </div>
          </div>
          {solo ? null : (
            <div className={styles.heroArt}>
              {corporateMap && <Decor slot="corporate.sky" />}
              {craCorrespondence && <Decor slot="cra.sky" />}
              {business ? (
                <BusinessHero />
              ) : corporateMap ? (
                <CorporateHero />
              ) : bookkeepingBinders ? (
                <BookkeepingBinderAnimation />
              ) : drivePhone ? (
                <DriveHero />
              ) : craCorrespondence ? (
                <CraHero />
              ) : gstMachine ? (
                <GstHero />
              ) : (
                (motion("hero") ?? (
                  <div className={styles.emblem} aria-hidden="true" data-reveal>
                    <span className={styles.emblemTile}>
                      <Emblem strokeWidth={1.5} />
                    </span>
                    <ul className={styles.emblemTags}>
                      {page.intro.bullets.slice(0, 3).map((b, i) => (
                        <li key={b} style={{ "--i": i }}>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
        {city ? (
          <div className={styles.heroCityArt} data-reveal>
            <CityHero />
          </div>
        ) : null}
      </section>

      {/* Intro: what the service is, with its promises */}
      {!introAfterFit ? <Intro page={page} graphic={motion("intro")} /> : null}

      {/* Who it is for */}
      <section
        className={`${styles.fit} ${page.fit.layout === "scroll" ? styles.fitScroll : ""}`}
        aria-labelledby="fit-title"
      >
        <div className={styles.wrap}>
          {page.fit.layout === "scroll" ? (
            <FitScroll cards={page.fit.cards}>
              <Head eyebrow={page.nav} title={page.fit.title} lead={page.fit.lead} id="fit-title" />
            </FitScroll>
          ) : (
            <>
              <Head eyebrow={page.nav} title={page.fit.title} lead={page.fit.lead} id="fit-title" />
              <div className={page.motionIn === "fit" ? styles.fitWithMotion : undefined}>
                {motion("fit")}
                <ul className={styles.cards} data-count={page.fit.cards.length}>
                  {page.fit.cards.map((card, i) => {
                    const Icon = FIT_ICONS[card.icon];
                    return (
                      <li key={card.title} className={styles.card} data-reveal>
                        <span className={styles.cardTop}>
                          <span className={styles.cardIcon} aria-hidden="true">
                            <Icon strokeWidth={1.75} />
                          </span>
                          <span className={styles.cardNum} aria-hidden="true">
                            {pad(i + 1)}
                          </span>
                        </span>
                        <h3 className={styles.cardTitle}>{card.title}</h3>
                        {card.text ? <p className={styles.cardText}>{card.text}</p> : null}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </>
          )}
          {page.fit.closing ? (
            <p className={styles.closing} data-reveal>
              <span>{page.fit.closing}</span>
            </p>
          ) : null}
        </div>
      </section>

      {introAfterFit ? <Intro page={page} graphic={motion("intro")} /> : null}

      {/* Record folders (Bookkeeping) */}
      {page.folders ? (
        <section className={styles.folders} aria-labelledby="folders-title">
          <div className={styles.wrap}>
            <Head
              id="folders-title"
              eyebrow={page.folders.eyebrow}
              title={page.folders.title}
              lead={page.folders.lead}
            />
            <RecordFolders folders={page.folders.items} />
          </div>
        </section>
      ) : null}

      {/* What we handle */}
      {page.handle ? (
        <section
          className={`${styles.handle} ${showIncomeChecklist ? styles.handleChecklist : ""}`}
          aria-labelledby="handle-title"
        >
          <div
            className={`${styles.wrap} ${styles.split}`}
            data-motion={page.motionIn === "handle" || undefined}
          >
            <div className={page.motionIn === "handle" ? undefined : styles.flowHandle}>
              <Head
                title={page.handle.title}
                lead={showIncomeChecklist ? undefined : page.handle.lead}
                id="handle-title"
              />
              {showIncomeChecklist ? (
                <div className={`${styles.paper} ${styles.incomeCard}`} data-reveal>
                  <p className={styles.paperLead}>{page.handle.lead}</p>
                  <ul className={styles.boxes}>
                    {page.handle.items.map((item) => (
                      <li key={item} data-handle-item>
                        <span className={styles.box} aria-hidden="true">
                          <Check strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <ol className={styles.rows}>
                  {page.handle.items.map((item, i) => (
                    <li key={item} data-reveal data-handle-item>
                      <span className={styles.rowNum} aria-hidden="true">
                        {pad(i + 1)}
                      </span>
                      {item}
                    </li>
                  ))}
                </ol>
              )}
              {page.handle.closing ? (
                showIncomeChecklist ? (
                  <aside className={`${styles.callout} ${styles.incomeAdvice}`} data-reveal>
                    <span className={styles.calloutMark} aria-hidden="true">
                      ?
                    </span>
                    <p>{page.handle.closing}</p>
                  </aside>
                ) : (
                  <p className={styles.handleClosing} data-reveal>
                    {page.handle.closing}
                  </p>
                )
              ) : null}
            </div>
            {motion("handle")}
          </div>
        </section>
      ) : null}

      {/* What you'll need */}
      <section className={styles.needs} aria-labelledby="needs-title">
        <div
          className={`${styles.wrap} ${styles.split}`}
          data-motion={page.motionIn === "needs" || undefined}
        >
          <div className={page.motionIn === "needs" ? undefined : styles.flowNeeds}>
            <Head title={page.needs.title} id="needs-title" />
            <div className={styles.paper} data-reveal>
              <p className={styles.paperLead}>{page.needs.lead}</p>
              <List ordered={page.needs.ordered} className={styles.boxes}>
                {page.needs.items.map((item) => (
                  <li key={item}>
                    <span className={styles.box} aria-hidden="true">
                      <Check strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </List>
            </div>
            <aside className={styles.callout} data-reveal>
              <span className={styles.calloutMark} aria-hidden="true">
                !
              </span>
              <div>
                <p className={styles.calloutTitle}>{page.needs.noteTitle}</p>
                <p>{page.needs.noteText}</p>
              </div>
            </aside>
          </div>
          {motion("needs")}
        </div>
      </section>

      {/* Call to action */}
      <section className={styles.cta} aria-labelledby="cta-title">
        <div className={styles.wrap}>
          <div className={styles.ctaPanel}>
            <Decor slot="service.sky" />
            <Decor slot="service.booking" />
            <div className={styles.ctaCopy} data-reveal>
              <p className={styles.ctaEyebrow}>{page.hero.title}</p>
              <h2 id="cta-title" className={styles.ctaTitle}>
                {page.intro.tagline}
              </h2>
              <Actions page={page} tone="dark" />
            </div>
          </div>
        </div>
      </section>
    </ServiceReveal>
  );
}

function List({ ordered, className, children }) {
  return ordered ? (
    <ol className={className}>{children}</ol>
  ) : (
    <ul className={className}>{children}</ul>
  );
}

function Checklist({ items, card }) {
  return (
    <ul className={card ? `${styles.checks} ${styles.checksCard}` : styles.checks}>
      {items.map((b) => (
        <li key={b}>
          <span className={styles.tick} aria-hidden="true">
            <Check strokeWidth={3} />
          </span>
          {b}
        </li>
      ))}
    </ul>
  );
}
