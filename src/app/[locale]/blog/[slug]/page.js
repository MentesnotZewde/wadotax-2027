import { seo } from "@/i18n/routes";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { useCopy } from "@/i18n/copy";
import Link from "next/link";
import { WHATSAPP } from "@/components/sections/hero/content";
import legal from "@/components/legal/LegalPage.module.css";
import { BLOG_ARTICLES, blogArticle } from "@/data/blog-articles";
import { articles } from "../articles";
import s from "./article.module.css";

// Same addresses as the old wadotax.ca/blog/* articles.
export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_ARTICLES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = blogArticle(slug);
  if (!article) return {};
  const path = "/blog/" + slug;
  // The articles exist in English only, so the French address points search
  // engines to the English one instead of claiming to be a translation.
  return {
    ...seo(path, "en", article.meta.title, article.meta.description, "article"),
    alternates: { canonical: path },
  };
}

export default async function Page({ params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const article = blogArticle(slug);
  if (!article) notFound();
  return <Article article={article} french={locale === "fr"} />;
}

function Article({ article, french }) {
  const copy = useCopy();
  const card = articles.find(({ href }) => href === "/blog/" + article.slug);
  const body = french ? article.html.replaceAll('href="/blog/', 'href="/fr/blog/') : article.html;

  return (
    <main className={legal.page}>
      <header className={legal.intro}>
        <div className={s.wrap}>
          <nav className={s.crumbs} aria-label={copy("Breadcrumb")}>
            <Link href={copy("/")}>{copy("Home")}</Link>
            <span aria-hidden="true">/</span>
            <Link href={copy("/blog")}>{copy("Blog")}</Link>
          </nav>
          <h1 className={s.title} lang="en-CA">
            {article.title}
          </h1>
          {french && <p className={legal.updated}>Cet article est offert en anglais seulement.</p>}
        </div>
      </header>
      <article className={`${s.wrap} ${s.body}`} lang="en-CA">
        <div
          aria-hidden="true"
          className={s.photo}
          style={{
            backgroundPosition: `${(card.image % 3) * 50}% ${Math.floor(card.image / 3) * 50}%`,
          }}
        />
        {/* Static, trusted copy from the client's published article. */}
        <div className={legal.prose} dangerouslySetInnerHTML={{ __html: body }} />
        <aside className={s.cta}>
          {article.cta.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
            Contact Wado Tax
          </a>
        </aside>
      </article>
    </main>
  );
}
