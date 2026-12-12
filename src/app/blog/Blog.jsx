"use client";
import { useRef, useState, useEffect, useEffectEvent } from "react";
import { gsap } from "gsap";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Pause, Play, Search, X } from "lucide-react";
import useLoaderDone from "@/hooks/use-loader-done";
import { articles } from "./articles";
import s from "./blog.module.css";
const categories = [
  "All articles",
  "2027 filing",
  "Personal tax",
  "Drivers",
  "Small business",
  "Newcomers",
  "Tax planning",
];
export default function Blog({ children }) {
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
      [a.title, a.heading, a.category, a.description, a.body?.replace(/<[^>]+>/g, " ")]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <main className={s.blog}>
      <nav aria-label="Breadcrumb" className={s.crumbs}>
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Blog</span>
      </nav>
      <section ref={hero} className={s.hero}>
        {children}
        <div className={s.copy}>
          <h1 data-reveal>
            Canada’s 2027
            <br />
            <span>tax season</span>
          </h1>
          <p data-reveal>
            Filing your 2026 return? Find out when to file, when to pay and which documents to
            gather.
          </p>
          <button
            data-reveal
            className={s.cta}
            aria-haspopup="dialog"
            onClick={() => open(articles[0])}
          >
            Read the guide <ArrowRight size={20} />
          </button>
        </div>
        <button
          className={s.motion}
          aria-label={paused ? "Play animation" : "Pause animation"}
          onClick={() => pause(!paused)}
        >
          {paused ? <Play size={18} /> : <Pause size={18} />}
        </button>
      </section>
      <div className={s.bar}>
        <h2>Explore articles</h2>
        <label className={s.search}>
          <Search size={18} />
          <input
            type="search"
            aria-label="Search articles"
            placeholder="Search articles…"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </div>
      <div className={s.filters} role="group" aria-label="Filter by category">
        {categories.map((c) => (
          <button key={c} aria-pressed={category === c} onClick={() => filter(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="sr-only" role="status">
        {shown.length} {shown.length === 1 ? "article" : "articles"} found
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
                Read article <i>{a.href ? <ArrowUpRight size={18} /> : <ArrowRight size={18} />}</i>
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
            No matches. Clear filters
          </button>
        )}
      </div>
      <dialog ref={reader} aria-labelledby="wt-blog-title" data-lenis-prevent="">
        <button aria-label="Close" onClick={() => reader.current.close()}>
          <X />
        </button>
        <small>{current.category}</small>
        <h2 id="wt-blog-title">{current.title}</h2>
        {/* Only locally authored, fixed HTML from articles.js. */}
        <div dangerouslySetInnerHTML={{ __html: current.body }} />
        <a href={current.source} target="_blank" rel="noopener noreferrer">
          Read the CRA guidance ↗
        </a>
        <p>WadoTax · December 12, 2026</p>
      </dialog>
    </main>
  );
}
