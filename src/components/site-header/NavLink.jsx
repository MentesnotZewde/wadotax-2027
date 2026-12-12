"use client";

import NavMark from "./NavMark";
import useIsActive from "./use-is-active";
import styles from "./SiteHeader.module.css";

const VARIANTS = {
  bar: styles.link,
  dock: styles.dockLink,
  menu: styles.menuLink,
  tag: styles.tag,
};

/** One navigation link. Sets aria-current="page" on the active route. */
export default function NavLink({ item, variant = "bar" }) {
  const isActive = useIsActive();
  return (
    <a
      href={item.href}
      aria-current={isActive(item.href) ? "page" : undefined}
      className={VARIANTS[variant]}
    >
      <span data-nav-label className={styles.label}>
        {item.label}
      </span>
      {variant === "bar" ? <NavMark /> : null}
    </a>
  );
}
