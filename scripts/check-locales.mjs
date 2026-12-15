// Run against the local production preview with node scripts/check-locales.mjs.
import assert from "node:assert/strict";
import { BLOG_ARTICLES } from "../src/data/blog-articles.js";
import { SERVICE_PAGES } from "../src/data/service-pages.js";

const origin = "http://127.0.0.1:3000";
const domain = "https://www.wadotax.ca";
const pages = [
  ["/", "/fr"],
  ["/about-us", "/fr/about-us"],
  ["/contact-us", "/fr/contact-us"],
  ["/blog", "/fr/blog"],
  ["/privacy-policy", "/politique-de-confidentialite"],
  ["/terms-of-service", "/conditions-de-service"],
  ...SERVICE_PAGES.map(({ slug }) => [`/our-services/${slug}`, `/fr/our-services/${slug}`]),
];

for (const [english, french] of pages) {
  for (const [lang, path, other] of [
    ["en-CA", english, french],
    ["fr-CA", french, english],
  ]) {
    const response = await fetch(origin + path, { redirect: "manual" });
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.ok(html.includes(`<html lang="${lang}"`), path);
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert.equal(new URL(canonical).href, new URL(path, domain).href, path);
    for (const tag of ["og:title", "og:description", "og:url", "og:image", "twitter:card"])
      assert.ok(html.includes(`="${tag}" content="`), path + " " + tag);
    assert.ok(html.includes("max-image-preview:large"), path + " robots");
    assert.ok(html.includes('"@type":"AccountingService"'), path + " business details");
    for (const [code, destination] of [
      ["en-CA", english],
      ["fr-CA", french],
      ["x-default", english],
    ]) {
      const url = destination === "/" ? domain : domain + destination;
      assert.ok(
        html.includes(`<link rel="alternate" hrefLang="${code}" href="${url}"`),
        path + " " + code,
      );
    }
    const links = html.match(/<a [^>]*hrefLang="[^"]+"[^>]*>/g) || [];
    assert.ok(
      links.some((link) => link.includes(`href="${other}"`)),
      path + " language switch",
    );
  }
}
// Articles are English only: both addresses work and name the English one as canonical.
for (const { slug, html: body } of BLOG_ARTICLES) {
  for (const prefix of ["", "/fr"]) {
    const response = await fetch(`${origin}${prefix}/blog/${slug}`, { redirect: "manual" });
    assert.equal(response.status, 200, prefix + slug);
    const html = await response.text();
    assert.ok(html.includes(`<link rel="canonical" href="${domain}/blog/${slug}"`), prefix + slug);
    if (!prefix) assert.ok(html.includes(body), slug + " wording");
  }
}
assert.equal((await fetch(origin + "/blog/unknown")).status, 404);

const sitemap = await (await fetch(origin + "/sitemap.xml")).text();
const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).href);
const expected = [...pages.flat(), ...BLOG_ARTICLES.map(({ slug }) => "/blog/" + slug)];
assert.deepEqual([...listed].sort(), expected.map((path) => new URL(path, domain).href).sort());
const robots = await (await fetch(origin + "/robots.txt")).text();
assert.ok(robots.includes(`Sitemap: ${domain}/sitemap.xml`));
const booking = await fetch(origin + "/book-call", { redirect: "manual" });
assert.equal(new URL(booking.headers.get("location")).hostname, "outlook.office365.com");
assert.equal((await fetch(origin + "/brand/wadotax-share.png")).status, 200);

const returning = await fetch(origin + "/", {
  headers: { cookie: "WADO_LANGUAGE=fr" },
  redirect: "manual",
});
assert.equal(returning.status, 307);
assert.equal(new URL(returning.headers.get("location"), origin).pathname, "/fr");
console.log(
  `Verified ${pages.length * 2} localized pages, ${BLOG_ARTICLES.length} articles, the sitemap, robots.txt and redirects.`,
);
