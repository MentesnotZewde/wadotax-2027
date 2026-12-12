"use client";

/**
 * Walking crowd on a canvas for the Personal tax hero street.
 *
 * Adapted from Skiper UI "Skiper 39 / Crowd Canvas" (https://skiper-ui.com,
 * free version: attribution to Skiper UI), itself inspired by
 * https://codepen.io/zadvorsky/pen/xxwbBQV. Rewritten in JavaScript with the
 * site's own original cast (people.js) instead of the Open Peeps sheet: each
 * person walks along the sidewalk through an eight-frame stride and is
 * replaced by someone else when they leave. Also drives the streetcar.
 *
 * Runs only on screen, in a visible tab and without reduced motion; otherwise
 * the server-rendered still crowd and parked streetcar stay in place.
 */
import { gsap } from "gsap";
import { useEffect, useRef } from "react";
import { CAST, ROWS, SPRITE, personSvg } from "./people";
import styles from "./Crowd.module.css";

const FRAMES = 8;
// The canvas covers the bottom third of the scene (viewBox y 400-600).
const GROUND = 0.96;
// Figure height as a share of the street band; larger on phones.
const figure = () => (window.matchMedia("(max-width: 767px)").matches ? 0.86 : 0.66);

const rand = (min, max) => min + Math.random() * (max - min);

export default function CrowdCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const root = canvas?.closest("[data-crowd]");
    if (!canvas || !root) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    // Resolve the brand tokens once; canvas images cannot read CSS variables.
    const css = getComputedStyle(root);
    const palette = {
      navy: css.getPropertyValue("--primary").trim() || "#0C1B38",
      yellow: css.getPropertyValue("--accent").trim() || "#FFCC00",
      white: css.getPropertyValue("--background").trim() || "#FFFFFF",
    };

    const sprites = CAST.map((person) =>
      Array.from({ length: FRAMES }, (_, f) => {
        const img = new Image();
        img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
          personSvg(person, f / FRAMES, palette),
        )}`;
        return img;
      }),
    );

    const stage = { w: 0, h: 0, dpr: 1, fig: 0.66 };
    let pool = [];
    let walkers = [];

    const spawn = (slot) => {
      const id = pool.splice((Math.random() * pool.length) | 0, 1)[0];
      const person = CAST[id];
      const row = (Math.random() * ROWS.length) | 0;
      const dir = Math.random() > 0.5 ? 1 : -1;
      const height = stage.h * stage.fig * ROWS[row].size * (person.scale ?? 1);
      const width = (height * SPRITE.w) / SPRITE.h;
      const speed = rand(0.85, 1.15) * (person.pace ?? 1) * stage.h * stage.fig * 0.26;
      // `slot` (0-1) spreads the first crowd evenly; later walkers enter from an edge.
      const x = slot === undefined ? (dir === 1 ? -width : stage.w + width) : slot * stage.w;
      return { id, row, dir, height, width, speed, x, phase: Math.random() };
    };

    const populate = () => {
      pool = [...CAST.keys(), ...CAST.keys()];
      const count = Math.round(Math.min(32, Math.max(11, stage.w / 46)));
      walkers = Array.from({ length: count }, (_, i) => spawn((i + rand(0.15, 0.85)) / count));
    };

    const resize = () => {
      stage.dpr = Math.min(window.devicePixelRatio || 1, 2);
      stage.fig = figure();
      stage.w = canvas.clientWidth;
      stage.h = canvas.clientHeight;
      canvas.width = Math.round(stage.w * stage.dpr);
      canvas.height = Math.round(stage.h * stage.dpr);
      populate();
    };

    const draw = () => {
      ctx.setTransform(stage.dpr, 0, 0, stage.dpr, 0, 0);
      ctx.clearRect(0, 0, stage.w, stage.h);
      const order = [...walkers].sort((a, b) => b.row - a.row);
      for (const w of order) {
        const img = sprites[w.id][Math.floor(w.phase * FRAMES) % FRAMES];
        if (!img.complete) continue;
        const y = stage.h * (GROUND - ROWS[w.row].lift);
        ctx.save();
        ctx.translate(w.x, y);
        ctx.scale(w.dir, 1);
        ctx.drawImage(img, -w.width / 2, -w.height * SPRITE.feet, w.width, w.height);
        ctx.restore();
      }
    };

    const tick = (_time, deltaMs) => {
      const dt = Math.min(deltaMs, 64) / 1000;
      walkers = walkers.map((w) => {
        const next = { ...w, x: w.x + w.dir * w.speed * dt };
        next.phase = (w.phase + (w.speed * dt) / (w.height * 0.56)) % 1;
        const gone = w.dir === 1 ? next.x > stage.w + w.width : next.x < -w.width;
        if (!gone) return next;
        pool.push(w.id);
        return spawn();
      });
      draw();
    };

    // Streetcar: crosses the part of the street that is actually in view
    // (narrow screens crop the scene from the right), then repeats.
    const car = root.querySelector("[data-streetcar]");
    const scene = root.querySelector("svg");
    let ride = null;
    const route = () => {
      if (!car || !scene) return;
      const wasActive = ride ? !ride.paused() : false;
      ride?.kill();
      const scale = Math.max(scene.clientWidth / 2040, scene.clientHeight / 600);
      const left = 2040 - scene.clientWidth / scale;
      const from = left - 300 - 1580;
      const to = 2040 + 20 - 1580;
      ride = gsap.fromTo(
        car,
        { x: from },
        {
          x: to,
          duration: (to - from) / 55,
          ease: "none",
          repeat: -1,
          repeatDelay: 2,
          paused: true,
        },
      );
      ride.progress(0.3);
      if (wasActive) ride.play();
    };
    route();

    let running = false;
    let onScreen = false;
    const update = () => {
      const should = onScreen && document.visibilityState === "visible";
      if (should && !running) {
        gsap.ticker.add(tick);
        ride?.play();
      }
      if (!should && running) {
        gsap.ticker.remove(tick);
        ride?.pause();
      }
      running = should;
    };

    resize();
    root.dataset.live = "";
    Promise.all(sprites.flat().map((img) => img.decode().catch(() => {}))).then(draw);

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    io.observe(root);
    const ro = new ResizeObserver(() => {
      if (canvas.clientWidth !== stage.w || canvas.clientHeight !== stage.h) {
        resize();
        route();
        draw();
      }
    });
    ro.observe(canvas);
    document.addEventListener("visibilitychange", update);

    return () => {
      gsap.ticker.remove(tick);
      ride?.kill();
      if (car) gsap.set(car, { clearProps: "transform" });
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", update);
      delete root.dataset.live;
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
