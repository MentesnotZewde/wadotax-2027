"use client";
import { Globe } from "lucide-react";
import { useLocale } from "next-intl";
import { usePathname } from "next/navigation";
import { localPath, languages } from "@/i18n/routes";
import styles from "./SiteHeader.module.css";
export function LanguageLink({ target, href, onClick, ...props }) {
  return (
    <a
      {...props}
      href={href}
      lang={target + "-CA"}
      hrefLang={target + "-CA"}
      onClick={(event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        document.cookie = "WADO_LANGUAGE=" + target + "; Path=/; Max-Age=31536000; SameSite=Lax";
        onClick?.(event);
      }}
    />
  );
}
export default function LanguageSwitch() {
  const locale = useLocale();
  const path = usePathname();
  const target = locale === "en" ? "fr" : "en";
  return (
    <LanguageLink
      target={target}
      className={styles.language}

      href={localPath(path, target)}
      aria-label={languages[target]}
      onClick={(e) => {
        e.currentTarget.href =
          localPath(location.pathname, target) + location.search + location.hash;
      }}
    >
      <Globe size={17} aria-hidden="true" />
      {target.toUpperCase()}
    </LanguageLink>
  );
}
