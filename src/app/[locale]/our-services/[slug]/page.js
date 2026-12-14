import { seo } from "@/i18n/routes";
import { setRequestLocale } from "next-intl/server";
import serviceCopy from "@/i18n/services-fr.json";
import { translate } from "@/i18n/copy";
import { notFound } from "next/navigation";
import ServicePage from "@/components/service-page/ServicePage";
import { SERVICE_PAGES, servicePage } from "@/data/service-pages";

// Same addresses as wadotax.ca/our-services/*; all seven are prerendered.
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map(({ slug }) => ({ slug }));
}

function localized({ slug, locale }) {
  const page = servicePage(slug);
  return locale === "fr" ? translate(page, serviceCopy) : page;
}
export async function generateMetadata({ params }) {
  const route = await params,
    page = localized(route);
  if (!page) return {};
  return seo("/our-services/" + page.slug, route.locale, page.meta.title, page.meta.description);
}
export default async function Page({ params }) {
  const route = await params;
  setRequestLocale(route.locale);
  const page = localized(route);
  if (!page) notFound();
  return <ServicePage page={page} />;
}
