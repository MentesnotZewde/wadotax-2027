import { LanguageLink } from "@/components/site-header/LanguageSwitch";
import styles from "./LegalPage.module.css";

const UI = {
  "en-CA": {
    label: "Legal",
    toc: "On this page",
    switchLabel: "Language",
    top: "Back to top",
  },
  "fr-CA": {
    label: "Juridique",
    toc: "Sur cette page",
    switchLabel: "Langue",
    top: "Retour en haut",
  },
};

/**
 * Shared layout for the legal documents (privacy policy, terms of service)
 * in English and French. The wording comes verbatim from the old site's data
 * files; this component only supplies the presentation: an introduction band
 * with a language switch, a table of contents and readable document styles.
 *
 * `languages` lists both versions: [{ lang, label, href }].
 */
export default function LegalPage({ doc, languages }) {
  const ui = UI[doc.lang];
  const tocList = (
    <ol className={styles.tocList}>
      {doc.toc.map((item) => (
        <li key={item.id}>
          <a href={`#${item.id}`}>{item.text}</a>
        </li>
      ))}
    </ol>
  );
  return (
    <main className={styles.page} lang={doc.lang}>
      <header className={styles.intro}>
        <div className={styles.wrap}>
          <p className={styles.label}>{ui.label}</p>
          <h1 className={styles.title}>{doc.title}</h1>
          <p className={styles.updated}>{doc.updated}</p>
          <nav aria-label={ui.switchLabel} className={styles.switch}>
            {languages.map((l) => {
              const current = l.lang === doc.lang;
              return (
                <LanguageLink
                  key={l.lang}
                  href={l.href}
                  target={l.lang.split("-")[0]}
                  aria-current={current ? "page" : undefined}
                  className={styles.switchLink}
                >
                  {l.label}
                </LanguageLink>
              );
            })}
          </nav>
        </div>
      </header>

      <div className={`${styles.wrap} ${styles.body}`}>
        <aside className={styles.aside}>
          {/* Desktop: always-visible sticky list. Smaller screens: collapsible. */}
          <nav aria-label={ui.toc} className={styles.tocDesktop}>
            <p className={styles.tocTitle}>{ui.toc}</p>
            {tocList}
          </nav>
          <details className={styles.tocMobile}>
            <summary className={styles.tocTitle}>{ui.toc}</summary>
            {tocList}
          </details>
        </aside>

        <article className={styles.prose}>
          {/* Static, trusted copy from the client's published page. */}
          <div dangerouslySetInnerHTML={{ __html: doc.html }} />
          <p className={styles.back}>
            <a href="#top">{ui.top} ↑</a>
          </p>
        </article>
      </div>
    </main>
  );
}
