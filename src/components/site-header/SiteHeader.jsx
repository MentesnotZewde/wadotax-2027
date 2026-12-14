import { useCopy } from "@/i18n/copy";
import LanguageSwitch from "./LanguageSwitch";
import Image from "next/image";
import Link from "next/link";
import MobileMenu from "./MobileMenu";
import NavCta from "./NavCta";
import NavLink from "./NavLink";
import ScrollDock from "./ScrollDock";
import ServicesMenu from "./ServicesMenu";
import { NAV_ITEMS } from "./nav-items";
import styles from "./SiteHeader.module.css";

/**
 * Site header. Server-rendered bar (logo, links, CTA); the dock and mobile
 * menu are small client components that toggle data attributes on <header>:
 * data-lifted (links moved to the dock), data-stuck (page scrolled, mobile)
 * and data-menu-open (mobile menu open).
 */
export default function SiteHeader() {
  const copy = useCopy();

  return (
    <header data-site-header className={styles.header}>
      <div data-header-bar className={styles.bar}>
        <Link href={copy("/")} className={styles.logo} aria-label={copy("Wado Tax home")}>
          <Image src="/brand/wadotax-logo.svg" width={72} height={68} alt="" priority />
        </Link>
        <nav data-bar-nav aria-label={copy("Main navigation")} className={styles.nav}>
          <ul className={styles.navList}>
            {copy(NAV_ITEMS).map((item) => (
              <li key={item.href}>
                {item.dropdown ? <ServicesMenu item={item} /> : <NavLink item={item} />}
              </li>
            ))}
          </ul>
        </nav>
        <LanguageSwitch />
        <NavCta className={styles.barCta} />
        <MobileMenu />
      </div>
      <ScrollDock />
    </header>
  );
}
