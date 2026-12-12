import { CAPTIONS } from "./data";

const FLIP = 0.7;

/**
 * One looping, deterministic master timeline (about 27 s): five connected
 * stories plus staggered "ambient" tile flips with 2–4 s rests. Tile faces
 * change via callbacks, so `resetStory` restores the server markup state.
 */
export function buildStory(root, gsap, { layout }) {
  const q = (s) => root.querySelector(s);
  const caption = q("[data-caption]");
  const hub = q("[data-hub-glow]");
  const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.8 });

  const tiles = {};
  root.querySelectorAll("[data-tile]").forEach((el) => {
    tiles[el.dataset.tile] = {
      rotor: el.querySelector("[data-rotor]"),
      front: el.querySelector('[data-face="front"]'),
      back: el.querySelector('[data-face="back"]'),
      ring: el.querySelector("[data-ring]"),
      n: el.querySelectorAll('[data-face="front"] [data-item]').length,
      at: 0,
    };
  });

  // 3D flip to the tile's next face: 180° on Y, or on X for variety.
  const flip = (id, t, axis = "y") => {
    const tile = tiles[id];
    const prop = axis === "x" ? "rotationX" : "rotationY";
    tl.call(
      () => {
        tile.back.dataset.show = String((tile.at + 1) % tile.n);
        gsap.set(
          tile.back,
          axis === "x" ? { rotationX: 180, rotationY: 0 } : { rotationY: 180, rotationX: 0 },
        );
      },
      null,
      t,
    );
    tl.fromTo(
      tile.rotor,
      { [prop]: 0 },
      { [prop]: 180, duration: FLIP, ease: "power2.inOut", immediateRender: false },
      t,
    );
    tl.call(
      () => {
        tile.at = (tile.at + 1) % tile.n;
        tile.front.dataset.show = String(tile.at);
        gsap.set(tile.rotor, { rotationX: 0, rotationY: 0 });
      },
      null,
      t + FLIP + 0.02,
    );
  };

  const light = (el, t, hold) => {
    if (!el) return;
    tl.to(el, { opacity: 1, duration: 0.35, ease: "power2.out" }, t);
    tl.to(el, { opacity: 0, duration: 0.5, ease: "power2.in" }, t + hold);
  };
  const ring = (id, t, hold) => light(tiles[id].ring, t, hold);
  const node = (id, t, hold) => light(q(`[data-node="${id}"] [data-glow]`), t, hold);
  const glowHub = (t, hold = 0.9) => light(hub, t, hold);

  const say = (text, t) => {
    tl.call(() => (caption.textContent = text), null, t);
    tl.fromTo(
      caption,
      { opacity: 0, y: 6 },
      { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", immediateRender: false },
      t,
    );
  };

  // A glowing segment travelling along a connector of the active layout.
  const pulse = (routes, t, dur = 1.1) => {
    routes.forEach((route) => {
      const p = q(`[data-layout="${layout}"] [data-pulse="${route}"]`);
      if (!p) return;
      tl.fromTo(
        p,
        { drawSVG: "0% 0%", opacity: 1 },
        { drawSVG: "0% 16%", duration: dur * 0.2, ease: "none", immediateRender: false },
        t,
      );
      tl.to(p, { drawSVG: "84% 100%", duration: dur * 0.6, ease: "none" }, t + dur * 0.2);
      tl.to(
        p,
        { drawSVG: "100% 100%", opacity: 0, duration: dur * 0.2, ease: "none" },
        t + dur * 0.8,
      );
    });
  };

  // 1 · WhatsApp → conversation → WadoTax
  say(CAPTIONS.chat, 0.2);
  ring("a1", 0.3, 2.4);
  flip("a1", 0.5);
  pulse(["group-reach"], 1.2);
  glowHub(2.2);

  // 2 · Uber → camera → odometer → DriveTax
  say(CAPTIONS.drive, 3.6);
  ring("b1", 3.7, 1.2);
  flip("b1", 3.9);
  ring("b5", 4.6, 2);
  flip("b5", 5);
  pulse(["group-records"], 5.6);
  glowHub(6.6);
  pulse(["service-drive"], 6.8, 0.9);
  node("service-drive", 7.6, 1.6);
  say(CAPTIONS.odometer, 7.8);

  // 3 · T4 → secure collection → personal income tax
  say(CAPTIONS.personal, 10.4);
  ring("b6", 10.5, 1.8);
  pulse(["group-records"], 11);
  glowHub(12);
  flip("b6", 12.2);
  pulse(["service-personal"], 12.2, 0.9);
  node("service-personal", 13, 1.4);

  // 4 · Receipts and invoices → bookkeeping → business tax
  say(CAPTIONS.business, 14.8);
  ring("b7", 14.9, 2);
  ring("b8", 14.9, 2);
  flip("b7", 15.1);
  flip("b8", 15.4, "x");
  pulse(["group-records"], 15.8);
  glowHub(16.8);
  pulse(["service-business", "service-corporate", "service-gst"], 17, 0.9);
  ["business", "corporate", "gst"].forEach((s) => node(`service-${s}`, 17.8, 1.4));

  // 5 · WadoTax → prepare → review → approve → file, then outcomes
  say(CAPTIONS.workflow, 19.6);
  glowHub(19.6, 0.8);
  pulse(["workflow-start"], 19.8);
  node("step-prepare", 20.8, 4.4);
  pulse(["step-review"], 21.2, 0.5);
  node("step-review", 21.7, 3.5);
  pulse(["outcome-documents"], 21.8, 1);
  node("outcome-documents", 22.7, 2.6);
  pulse(["step-approve"], 22.2, 0.5);
  node("step-approve", 22.7, 2.5);
  pulse(["step-file"], 23.2, 0.5);
  node("step-file", 23.7, 1.6);
  pulse(["outcome-confirmation", "outcome-benefits"], 23.8, 1);
  node("outcome-confirmation", 24.7, 1.6);
  node("outcome-benefits", 24.9, 1.4);

  // Story tiles return to their first faces.
  flip("a1", 8.2);
  flip("b1", 9.4);
  flip("b5", 13.6);
  flip("b6", 18.8);
  flip("b7", 22.2);
  flip("b8", 25.2, "x");

  // Ambient flips (rests of 2–4 s or more between a tile's flips).
  flip("b2", 1.6);
  flip("a2", 2.4);
  flip("b4", 2.9, "x");
  flip("a3", 5.4, "x");
  flip("b3", 6.9);
  flip("a4", 9.1);
  flip("b4", 11.5);
  flip("b2", 12.4);
  flip("a2", 13.2);
  flip("a3", 17.2, "x");
  flip("b4", 19.9, "x");
  flip("b3", 20.6);
  flip("a4", 21.6);

  tl.call(() => (caption.textContent = CAPTIONS.rest), null, 26.4);

  gsap.set(root.querySelectorAll("[data-pulse]"), { drawSVG: "0% 0%" });
  tl.data = { tiles };
  return tl;
}

/** Undo everything callbacks changed, restoring the server-rendered state. */
export function resetStory(root, gsap, tl) {
  const { tiles } = tl.data;
  tl.kill();
  Object.values(tiles).forEach((tile) => {
    tile.front.dataset.show = "0";
    tile.back.dataset.show = "1";
    gsap.set([tile.rotor, tile.back, tile.ring], { clearProps: "all" });
  });
  gsap.set(root.querySelectorAll("[data-pulse], [data-glow], [data-hub-glow], [data-caption]"), {
    clearProps: "all",
  });
  const caption = root.querySelector("[data-caption]");
  if (caption) caption.textContent = CAPTIONS.rest;
}
