// One paused GSAP timeline per scene. Markup holds each scene's final state, so
// reduced motion and no-JS show complete illustrations; these timelines only
// add the entrance. Transforms and opacity only (plus SVG stroke drawing).

const E = "expo.out";

const all = (root, name) => Array.from(root.querySelectorAll(`[data-wtx="${name}"]`));
const one = (root, name) => root.querySelector(`[data-wtx="${name}"]`);
const num = (el, key) => Number(el.dataset[key] || 0);

function count(tl, gsap, el, to, format, at, duration = 1.3) {
  const state = { v: 0 };
  const reset = () => {
    el.textContent = format(0);
  };
  reset();
  tl.call(reset, null, 0.01);
  tl.fromTo(
    state,
    { v: 0 },
    {
      v: to,
      duration,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = format(Math.round(state.v));
      },
    },
    at,
  );
}

const money = (n) => `$${n.toLocaleString("en-CA")}`;

function chat(root, gsap) {
  const tl = gsap.timeline({ paused: true });
  tl.from(one(root, "phone"), {
    y: 44,
    scale: 0.96,
    opacity: 0,
    transformOrigin: "50% 100%",
    duration: 0.9,
    ease: E,
  })
    .from(one(root, "head"), { y: 8, opacity: 0, duration: 0.5 }, 0.35)
    .from(all(root, "tag"), { x: 34, opacity: 0, duration: 0.7, ease: E, stagger: 0.1 }, 0.5)
    .from(all(root, "side"), { x: -34, opacity: 0, duration: 0.7, ease: E }, 0.6)
    .from(
      one(root, "send"),
      { scale: 0.3, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2)" },
      0.7,
    )
    .from(
      one(root, "msg1"),
      {
        scale: 0.6,
        opacity: 0,
        transformOrigin: "100% 100%",
        duration: 0.6,
        ease: "back.out(1.7)",
      },
      0.85,
    )
    .fromTo(
      one(root, "typing"),
      { opacity: 0, scale: 0.7, transformOrigin: "0% 100%" },
      { opacity: 1, scale: 1, duration: 0.3 },
      1.55,
    )
    .to(
      all(root, "dot"),
      { y: -5, duration: 0.26, ease: "sine.inOut", yoyo: true, repeat: 5, stagger: 0.1 },
      1.65,
    )
    .to(one(root, "typing"), { opacity: 0, duration: 0.2 }, 3.15)
    .fromTo(
      one(root, "msg2"),
      { opacity: 0, scale: 0.6, transformOrigin: "0% 100%" },
      { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)" },
      3.2,
    );
  return tl;
}

function drive(root, gsap) {
  const tl = gsap.timeline({ paused: true });
  const needles = all(root, "needle");
  tl.from(one(root, "cluster"), { y: 30, opacity: 0, duration: 0.8, ease: E });
  // Start-up self test: needles sweep to the top of the dial and back to rest.
  needles.forEach((needle) => {
    const origin = `${needle.dataset.cx} ${needle.dataset.cy}`;
    tl.fromTo(
      needle,
      { rotation: 0, svgOrigin: origin },
      { rotation: 270, duration: 0.75, ease: "power2.inOut" },
      0.45,
    ).to(needle, { rotation: 0, duration: 0.75, ease: "power2.inOut" }, 1.2);
  });
  tl.from(all(root, "zone"), { opacity: 0, duration: 0.4 }, 0.6)
    .from(
      one(root, "gear"),
      { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2.4)" },
      1.0,
    )
    .from(
      one(root, "phone"),
      { x: 50, y: 150, rotation: 10, opacity: 0, duration: 0.9, ease: E },
      2.1,
    )
    .fromTo(
      one(root, "bracket"),
      { scale: 1.3, opacity: 0, transformOrigin: "50% 50%" },
      { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2)" },
      2.8,
    )
    .fromTo(
      one(root, "scan"),
      { y: 0, opacity: 1 },
      { y: 100, duration: 0.85, ease: "sine.inOut", yoyo: true, repeat: 1 },
      3.1,
    )
    .to(one(root, "scan"), { opacity: 0, duration: 0.15 }, 4.8)
    .from(one(root, "record"), { y: 40, opacity: 0, duration: 0.8, ease: E }, 4.3)
    .to(
      one(root, "shutter"),
      { scale: 0.8, transformOrigin: "50% 50%", duration: 0.12, yoyo: true, repeat: 1 },
      4.95,
    )
    .fromTo(one(root, "flash"), { opacity: 0 }, { opacity: 0.95, duration: 0.08 }, 5.0)
    .to(one(root, "flash"), { opacity: 0, duration: 0.45 }, 5.08)
    .fromTo(
      one(root, "thumb"),
      { x: 368, y: -73, scale: 1.3, opacity: 0, transformOrigin: "50% 50%" },
      { opacity: 1, duration: 0.05 },
      5.08,
    )
    .to(one(root, "thumb"), { x: 0, y: 0, scale: 1, duration: 1, ease: "power3.inOut" }, 5.15)
    .from(
      one(root, "captured"),
      { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2.4)" },
      6.1,
    )
    .from(one(root, "reading"), { x: -12, opacity: 0, duration: 0.6, ease: E }, 6.1)
    .from(one(root, "log"), { x: -12, opacity: 0, duration: 0.6, ease: E }, 6.3)
    .from(
      all(root, "expense"),
      {
        scale: 0.5,
        opacity: 0,
        transformOrigin: "50% 50%",
        duration: 0.5,
        ease: "back.out(2)",
        stagger: 0.1,
      },
      6.45,
    );
  count(tl, gsap, one(root, "odo"), 48250, (n) => `${n.toLocaleString("en-CA")} km`, 1.05, 1.2);
  return tl;
}

function personal(root, gsap) {
  const tl = gsap.timeline({ paused: true });
  const docs = all(root, "doc");
  const chips = all(root, "chip");
  const label = one(root, "count");
  const progress = one(root, "progress");
  const setCount = (n) => () => {
    label.textContent =
      document.documentElement.lang === "fr-CA"
        ? `${n} document${n > 1 ? "s" : ""} sur 3`
        : `${n} of 3 documents`;
  };
  tl.call(setCount(0), null, 0.01)
    .from(docs, {
      y: -150,
      opacity: 0,
      rotation: (i) => [-14, 10, 16][i],
      transformOrigin: "50% 50%",
      duration: 1,
      ease: E,
      stagger: 0.22,
    })
    .from(one(root, "folder"), { y: 50, opacity: 0, duration: 0.9, ease: E }, 0.5)
    .fromTo(progress, { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 0, duration: 0.01 }, 0)
    .fromTo(
      chips,
      { scale: 0, opacity: 0, transformOrigin: "50% 50%" },
      { scale: 0, duration: 0.01 },
      0,
    )
    .to(
      docs,
      { y: "-=8", duration: 0.45, ease: "sine.inOut", yoyo: true, repeat: 1, stagger: 0.1 },
      1.2,
    );
  docs.forEach((doc, i) => {
    const at = 2.1 + i * 0.45;
    tl.to(
      doc,
      {
        x: num(doc, "tx"),
        y: num(doc, "ty"),
        scale: 0.2,
        opacity: 0,
        duration: 0.7,
        ease: "power3.in",
      },
      at,
    )
      .call(setCount(i + 1), null, at + 0.7)
      .to(progress, { scaleX: (i + 1) / 3, duration: 0.4, ease: "power2.out" }, at + 0.7)
      .to(chips[i], { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(2.2)" }, at + 0.7);
  });
  tl.from(
    one(root, "done"),
    { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2.4)" },
    3.85,
  ).to(one(root, "folder"), { y: -96, duration: 1, ease: E }, 4.1);
  return tl;
}

function business(root, gsap) {
  const tl = gsap.timeline({ paused: true });
  const from = (el) => num(el, "from");
  tl.from(one(root, "window"), {
    y: 20,
    scale: 0.94,
    opacity: 0,
    transformOrigin: "50% 50%",
    duration: 0.8,
    ease: E,
  })
    .from(
      all(root, "float"),
      {
        x: (i, el) => from(el) * 160,
        rotation: (i, el) => from(el) * -20,
        opacity: 0,
        transformOrigin: "50% 50%",
        duration: 1,
        ease: E,
      },
      0.3,
    )
    .from(
      all(root, "tile"),
      {
        x: (i, el) => from(el) * 120,
        y: 40,
        rotation: (i, el) => from(el) * 6,
        opacity: 0,
        transformOrigin: "50% 50%",
        duration: 0.9,
        ease: E,
        stagger: 0.1,
      },
      0.4,
    )
    .from(
      all(root, "bar"),
      {
        scaleY: 0,
        transformOrigin: "50% 100%",
        duration: 0.7,
        ease: "back.out(1.4)",
        stagger: 0.07,
      },
      1.0,
    )
    .fromTo(
      one(root, "trend"),
      { drawSVG: "0%" },
      { drawSVG: "100%", duration: 1, ease: "power2.inOut" },
      1.5,
    )
    .from(all(root, "row"), { x: -14, opacity: 0, duration: 0.5, ease: E, stagger: 0.15 }, 1.4)
    .from(
      all(root, "tick"),
      {
        scale: 0,
        transformOrigin: "50% 50%",
        duration: 0.45,
        ease: "back.out(2.4)",
        stagger: 0.15,
      },
      1.7,
    );
  all(root, "kpi").forEach((el, i) =>
    count(tl, gsap, el, num(el, "value"), money, 0.9 + i * 0.1, 1.4),
  );
  return tl;
}

function benefits(root, gsap) {
  const tl = gsap.timeline({ paused: true });
  const cards = all(root, "benefit");
  tl.from(one(root, "pill"), { y: -30, opacity: 0, duration: 0.7, ease: E })
    .fromTo(
      cards,
      {
        x: (i, el) => num(el, "dx"),
        y: (i, el) => num(el, "dy"),
        rotation: (i) => [-10, -3, 4, 11][i],
        scale: 0.9,
        opacity: 0,
        transformOrigin: "50% 50%",
      },
      { opacity: 1, duration: 0.3, stagger: 0.06 },
      0.2,
    )
    .to(cards, { x: 0, y: 0, rotation: 0, scale: 1, duration: 1, ease: E, stagger: 0.08 }, 0.8)
    .from(
      all(root, "icon"),
      {
        scale: 0,
        rotation: -20,
        transformOrigin: "50% 50%",
        duration: 0.55,
        ease: "back.out(2)",
        stagger: 0.1,
      },
      1.3,
    );
  all(root, "glow").forEach((glow, i) => {
    tl.fromTo(glow, { opacity: 0 }, { opacity: 1, duration: 0.25 }, 2.1 + i * 0.35).to(
      glow,
      { opacity: 0, duration: 0.45 },
      2.35 + i * 0.35,
    );
  });
  return tl;
}

function ready(root, gsap) {
  const tl = gsap.timeline({ paused: true });
  const minis = all(root, "mini");
  tl.from(one(root, "package"), {
    y: 30,
    scale: 0.95,
    opacity: 0,
    transformOrigin: "50% 50%",
    duration: 0.8,
    ease: E,
  })
    .fromTo(
      minis,
      { opacity: 0, x: 0, y: 0, scale: 1, transformOrigin: "50% 50%" },
      { opacity: 1, duration: 0.3, stagger: 0.12 },
      0.3,
    )
    .to(
      minis,
      {
        x: (i, el) => num(el, "dx"),
        y: (i, el) => num(el, "dy"),
        scale: 0.15,
        opacity: 0,
        duration: 0.7,
        ease: "power3.in",
        stagger: 0.15,
      },
      0.9,
    )
    .fromTo(one(root, "shackle"), { y: -12 }, { y: 0, duration: 0.35, ease: "power3.in" }, 1.75)
    .to(
      one(root, "package"),
      { scale: 1.03, transformOrigin: "50% 50%", duration: 0.15, yoyo: true, repeat: 1 },
      2.1,
    )
    .fromTo(
      one(root, "ring"),
      { drawSVG: "0%" },
      { drawSVG: "100%", duration: 1, ease: "power2.inOut" },
      2.1,
    )
    .from(one(root, "copy"), { y: 10, opacity: 0, duration: 0.6, ease: E }, 2.5)
    .from(
      one(root, "button"),
      { scale: 0.8, opacity: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2)" },
      2.7,
    )
    .from(one(root, "notice"), { y: 60, opacity: 0, duration: 0.9, ease: "back.out(1.4)" }, 3.1);
  return tl;
}

export const BUILDERS = { chat, drive, personal, business, benefits, ready };
