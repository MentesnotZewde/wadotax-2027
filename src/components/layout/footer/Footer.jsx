import { Decor, DecorationPreference } from "@/components/seasonal/Seasonal";
import { useCopy } from "@/i18n/copy";
import Image from "next/image";
import {
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  FileCheck2,
  Receipt,
  UserRound,
} from "lucide-react";
import { NAV_ITEMS } from "@/components/site-header/nav-items";
import FooterAnimator from "./FooterAnimator";
import { CONTACT, FOOTER_SERVICES, LEGAL_LINKS, SOCIALS } from "./content";
import styles from "./Footer.module.css";

const ICONS = {
  personal: UserRound,
  business: BriefcaseBusiness,
  books: BookOpen,
  corporate: Building2,
  support: FileCheck2,
  sales: Receipt,
};

export default function Footer() {
  const copy = useCopy();

  return (
    <footer
      id="contact"
      aria-label={copy("Wado Tax contact and navigation")}
      className={styles.footer}
    >
      <Decor slot="footer.sky" />
      <FooterAnimator className={styles.inner}>
        <div className={styles.base}>
          <div data-footer-details className={styles.details}>
            <div className={styles.brandBlock}>
              <a href="#top" aria-label={copy("Wado Tax — back to top")} className={styles.brand}>
                <Image
                  src="/brand/wadotax-logo-footer.svg"
                  width={140}
                  height={133}
                  alt="WadoTax Services"
                />
              </a>
              <nav aria-label={copy("Connect with Wado Tax")} className={styles.socials}>
                {SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} ${copy("(opens in a new tab)")}`}
                    title={social.label}
                  >
                    <svg viewBox={social.viewBox} fill="currentColor" aria-hidden="true">
                      <path d={social.path} />
                    </svg>
                  </a>
                ))}
              </nav>
            </div>
            <nav aria-label={copy("Footer navigation")} className={styles.navigation}>
              <p className={styles.label}>{copy("Explore")}</p>
              {copy(NAV_ITEMS).map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={index === 0 ? styles.home : undefined}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className={styles.contacts}>
              <p className={styles.label}>Contact</p>
              <address>
                <a href={`mailto:${copy(CONTACT).email}`}>{copy(CONTACT).email}</a>
                <a href={copy(CONTACT).phoneHref}>{copy(CONTACT).phone}</a>
                <p>
                  {copy(CONTACT).address}
                  <span>{copy(CONTACT).addressNote}</span>
                </p>
              </address>
            </div>
          </div>

          <div
            data-footer-bubbles
            className={styles.bubbles}
            aria-label={copy("Explore our tax services")}
          >
            <svg
              data-footer-floor
              className={styles.floor}
              aria-hidden="true"
              preserveAspectRatio="none"
            >
              <path />
            </svg>
            {[...copy(FOOTER_SERVICES), ...copy(FOOTER_SERVICES).slice(0, 2)].map(
              (service, index) => {
                const Icon = ICONS[service.icon];
                const duplicate = index >= copy(FOOTER_SERVICES).length;
                return (
                  <a
                    key={`${service.icon}-${index}`}
                    href={service.href}
                    data-footer-bubble
                    className={styles.bubble}
                    aria-label={duplicate ? undefined : service.label}
                    aria-hidden={duplicate || undefined}
                    tabIndex={duplicate ? -1 : 0}
                  >
                    <span data-footer-disc className={styles.disc}>
                      <Icon aria-hidden="true" strokeWidth={1.5} />
                      <span>{service.label}</span>
                    </span>
                  </a>
                );
              },
            )}
          </div>
          <div className={styles.circleSpace} aria-hidden="true" />

          <div data-footer-bottom className={styles.bottom}>
            <nav aria-label={copy("Legal")} className={styles.legal}>
              {copy(LEGAL_LINKS).map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
            <button type="button" data-footer-pause aria-pressed="false" className={styles.pause}>
              <span data-footer-pause-label>{copy("Pause animation")}</span>
            </button>
            <DecorationPreference />
            <p>© {new Date().getUTCFullYear()} Wado Tax Service Inc.</p>
            <a href="#top" className={styles.back}>
              {copy("Back to top")} <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </FooterAnimator>
    </footer>
  );
}
