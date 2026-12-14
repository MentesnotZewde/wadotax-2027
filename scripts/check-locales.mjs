// Run against the local production preview with node scripts/check-locales.mjs.
import assert from "node:assert/strict";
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
const returning = await fetch(origin + "/", {
  headers: { cookie: "WADO_LANGUAGE=fr" },
  redirect: "manual",
});
assert.equal(returning.status, 307);
assert.equal(new URL(returning.headers.get("location"), origin).pathname, "/fr");
console.log(`Verified ${pages.length * 2} localized pages and the French preference redirect.`);
