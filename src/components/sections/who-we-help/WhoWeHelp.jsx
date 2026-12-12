import Image from "next/image";
import ServiceIcon from "@/components/sections/services/ServiceIcon";
import TeamDoodle from "./TeamDoodle";
import WhoWeHelpAnimator from "./WhoWeHelpAnimator";
import {
  WHO_CARDS,
  WHO_HEADING,
  WHO_ILLUSTRATION,
  WHO_INTRO,
  WHO_LABELS,
  WHO_NOTE,
} from "./content";
import styles from "./WhoWeHelp.module.css";

/** Words wrapped in clips so the animator can slide each one up (text stays readable without JS). */
function Words({ text }) {
  return text
    .trim()
    .split(/\s+/)
    .map((word, i) => (
      <span key={`${word}-${i}`}>
        {i > 0 ? " " : null}
        <span className={styles.clip}>
          <span data-who-word className={styles.word}>
            {word}
          </span>
        </span>
      </span>
    ));
}

export default function WhoWeHelp() {
  return (
    <section id="who-we-help" aria-labelledby="who-we-help-title" className={styles.section}>
      <WhoWeHelpAnimator className={styles.wrapper}>
        <header className={styles.head}>
          <div>
            <p data-who-copy className={styles.eyebrow}>
              {WHO_HEADING.eyebrow}
            </p>
            <h2 data-who-title id="who-we-help-title" className={styles.heading}>
              <Words text={WHO_HEADING.title[0]} />{" "}
              <span data-who-mark className={styles.mark}>
                <Words text={WHO_HEADING.title[1]} />
              </span>
            </h2>
            {WHO_INTRO.map((text) => (
              <p data-who-copy key={text} className={styles.intro}>
                {text}
              </p>
            ))}
          </div>
          <div data-who-media className={styles.art}>
            {WHO_ILLUSTRATION ? (
              <Image
                src={WHO_ILLUSTRATION.src}
                alt=""
                width={WHO_ILLUSTRATION.width}
                height={WHO_ILLUSTRATION.height}
                sizes="(max-width: 991px) 340px, 440px"
                className={styles.artImage}
              />
            ) : (
              <TeamDoodle />
            )}
          </div>
        </header>

        <ul className={styles.cards} aria-label="Who we help">
          {WHO_CARDS.map((card) => (
            <li key={card.id} data-who-card className={styles.slot}>
              <a href={card.href} className={styles.card}>
                <h3 data-who-title className={styles.title}>
                  <Words text={card.title} />
                </h3>
                <span className={styles.thumb}>
                  <span className={styles.thumbIn}>
                    {card.image ? (
                      <Image
                        src={card.image}
                        alt={card.imageAlt}
                        fill
                        sizes="(max-width: 767px) 90vw, (max-width: 991px) 45vw, 340px"
                        className={styles.photo}
                      />
                    ) : (
                      <ServiceIcon name={card.icon} />
                    )}
                  </span>
                </span>
                <dl className={styles.facts}>
                  {["situation", "help", "outcome"].map((key) => (
                    <div key={key}>
                      <dt>{WHO_LABELS[key]}</dt>
                      <dd>{card[key]}</dd>
                    </div>
                  ))}
                </dl>
                <span className={styles.more}>
                  Learn more <span aria-hidden="true">↗</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <p data-who-copy className={styles.note}>
          {WHO_NOTE}
        </p>
      </WhoWeHelpAnimator>
    </section>
  );
}
