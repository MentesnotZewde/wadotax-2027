import { BLOG_ARTICLES } from "@/data/blog-articles";
import { SERVICE_PAGES } from "@/data/service-pages";
import { localPath, locales } from "@/i18n/routes";

const address = (path, locale) => new URL(localPath(path, locale), "https://www.wadotax.ca").href;

const bilingual = [
  "/",
  ...SERVICE_PAGES.map(({ slug }) => "/our-services/" + slug),
  "/about-us",
  "/contact-us",
  "/blog",
  "/privacy-policy",
  "/terms-of-service",
];

export default function sitemap() {
  return [
    ...bilingual.flatMap((path) =>
      locales.map((locale) => ({
        url: address(path, locale),
        alternates: {
          languages: { "en-CA": address(path, "en"), "fr-CA": address(path, "fr") },
        },
      })),
    ),
    // English only.
    ...BLOG_ARTICLES.map(({ slug }) => ({ url: address("/blog/" + slug, "en") })),
  ];
}
