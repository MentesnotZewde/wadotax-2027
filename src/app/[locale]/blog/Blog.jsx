"use client";
import { Decor } from "@/components/seasonal/Seasonal";
import { useCopy } from "@/i18n/copy";
import { useRef, useState, useEffect, useEffectEvent } from "react";
import { gsap } from "gsap";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Pause, Play, Search, X } from "lucide-react";
import useLoaderDone from "@/hooks/use-loader-done";
import frBlog from "@/i18n/blog-fr.json";
import { translate } from "@/i18n/copy";
import { useLocale } from "next-intl";
import { articles as original } from "./articles";
import s from "./blog.module.css";
const french = translate(original, frBlog);
const normalizeSearch = (text) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const filters = [
  "All articles",
  "2027 filing",
  "Personal tax",
  "Drivers",
  "Small business",
  "Newcomers",
  "Tax planning",
];
export default function Blog({ children }) {
  const copy = useCopy();
  const fr = useLocale() === "fr";
  const articles = fr ? french : original;
  const categories = fr ? filters.map((c) => frBlog[c] || copy(c)) : filters;

  const [current, select] = useState(articles[0]),
    [category, filter] = useState(categories[0]),
    [query, search] = useState(""),
    [paused, pause] = useState(false);
  const hero = useRef(null),
    reader = useRef(null);
  const motion = useRef(null);
  const ready = useLoaderDone();
  const syncPlayback = useEffectEvent(() => {
    motion.current?.paused(paused);
  });
  useEffect(() => {
    if (!ready) return;
    const mm = gsap.matchMedia(hero);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-reveal]", {
        y: 14,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
      });
      const timeline = gsap.timeline();
      motion.current = timeline;
      syncPlayback();
      for (const [name, duration] of [
        ["boat", 20],
        ["cloud", 14],
        ["wave", 5],
      ])
        timeline.to(
          "[data-" + name + "]",
          {
            x: "-=65",
            duration,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          },
          0,
        );
      return () => {
        motion.current = null;
      };
    });
    return () => mm.revert();
  }, [ready]);
  useEffect(() => {
    syncPlayback();
  }, [paused]);
  function open(article) {
    select(article);
    reader.current.showModal();
    reader.current.scrollTop = 0;
  }
  const shown = articles.filter(
    (a) =>
      (category === categories[0] || category === a.category) &&
      normalizeSearch(
        [a.title, a.heading, a.category, a.description, a.body?.replace(/<[^>]+>/g, " ")].join(" "),
      ).includes(normalizeSearch(query.trim())),
  );
  return (
    <main className={s.blog}>
      <nav aria-label={copy("Breadcrumb")} className={s.crumbs}>
        <Link href={copy("/")}>{copy("Home")}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{copy("Blog")}</span>
      </nav>
      <section ref={hero} className={s.hero}>
        <Decor slot="blog.sky" paused={paused} />
        {children}
        <div className={s.copy}>
          <h1 data-reveal>
            {copy("Canada’s 2027")}
            <br />
            <span>{copy("tax season")}</span>
          </h1>
          <p data-reveal>
            {copy(
              "Filing your 2026 return? Find out when to file, when to pay and which documents to gather.",
            )}
          </p>
          <button
            data-reveal
            className={s.cta}
            aria-haspopup="dialog"
            onClick={() => open(articles[0])}
          >
            {copy("Read the guide")} <ArrowRight size={20} />
          </button>
        </div>
        <button
          className={s.motion}
          aria-label={paused ? copy("Play animation") : copy("Pause animation")}
          onClick={() => pause(!paused)}
        >
          {paused ? <Play size={18} /> : <Pause size={18} />}
        </button>
      </section>
      <div className={s.bar}>
        <h2>{copy("Explore articles")}</h2>
        <label className={s.search}>
          <Search size={18} />
          <input
            type="search"
            aria-label={copy("Search articles")}
            placeholder={copy("Search articles…")}
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </div>
      <div className={s.filters} role="group" aria-label={copy("Filter by category")}>
        {categories.map((c) => (
          <button key={c} aria-pressed={category === c} onClick={() => filter(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="sr-only" role="status">
        {shown.length} {shown.length === 1 ? "article" : "articles"} {copy("found")}
      </div>
      <div className={s.grid}>
        {shown.map((a) => {
          const Tag = a.href ? "a" : "button";
          return (
            <Tag
              key={a.title}
              className={s.card}
              {...(a.href
                ? { href: a.href }
                : { onClick: () => open(a), "aria-haspopup": "dialog" })}
            >
              <h3>{a.heading}</h3>
              <div
                aria-hidden="true"
                className={s.photo}
                style={{
                  backgroundPosition:
                    [1, 50, 99][a.image % 3] + "% " + [2, 50, 98][Math.floor(a.image / 3)] + "%",
                }}
              />
              <small>{a.category}</small>
              <p>{a.description}</p>
              <span className={s.more}>
                {copy("Read article")}{" "}
                <i>{a.href ? <ArrowUpRight size={18} /> : <ArrowRight size={18} />}</i>
              </span>
            </Tag>
          );
        })}
        {!shown.length && (
          <button
            className={s.reset}
            onClick={() => {
              filter(categories[0]);
              search("");
            }}
          >
            {copy("No matches. Clear filters")}
          </button>
        )}
      </div>
      <dialog ref={reader} aria-labelledby="wt-blog-title" data-lenis-prevent="">
        <button aria-label={copy("Close")} onClick={() => reader.current.close()}>
          <X />
        </button>
        <small>{current.category}</small>
        <h2 id="wt-blog-title">{current.title}</h2>
        {/* Only locally authored, fixed HTML from articles.js. */}
        <div dangerouslySetInnerHTML={{ __html: current.body }} />
        <a href={current.source} target="_blank" rel="noopener noreferrer">
          {copy("Read the CRA guidance ↗")}
        </a>
        <p>{copy("WadoTax · December 12, 2026")}</p>
      </dialog>
    </main>
  );
}
