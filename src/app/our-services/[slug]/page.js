import { notFound } from "next/navigation";
import ServicePage from "@/components/service-page/ServicePage";
import { SERVICE_PAGES, servicePage } from "@/data/service-pages";

// Same addresses as wadotax.ca/our-services/*; all seven are prerendered.
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const page = servicePage((await params).slug);
  if (!page) return {};
  return {
    title: page.meta.title,
    description: page.meta.description,
    alternates: { canonical: `/our-services/${page.slug}` },
  };
}

export default async function Page({ params }) {
  const page = servicePage((await params).slug);
  if (!page) notFound();
  return <ServicePage page={page} />;
}
