import { seo } from "@/i18n/routes";
import { setRequestLocale } from "next-intl/server";
import Blog from "./Blog";
import Skyline from "./Skyline";
const english = {
  title: "Tax Tips & Guides Blog | Wado Tax Services",
  description:
    "Plain-language guides on Canadian taxes for newcomers, employees, rideshare and delivery drivers, and small business owners from Wado Tax Services.",
};
export async function generateMetadata({ params }) {
  const { locale } = await params;
  return seo(
    "/blog",
    locale,
    ...(locale === "fr"
      ? [
          "Guides fiscaux canadiens | WadoTax",
          "Conseils sur les impôts, le travail autonome, la TPS/TVH et les échéances au Canada.",
        ]
      : [english.title, english.description]),
  );
}
export default async function Page({ params }) {
  setRequestLocale((await params).locale);
  return <BlogPage />;
}
function BlogPage() {
  return (
    <Blog>
      <Skyline />
    </Blog>
  );
}
