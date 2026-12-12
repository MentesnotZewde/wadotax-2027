// Looping timelines for the shared service graphics. The business income
// illustration has its own server-rendered composition and scoped animator.
// Each animates from an empty start towards the final state in the markup.

const loop = (gsap) => gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1.8 });
const all = (el, s) => Array.from(el.querySelectorAll(s));
const pop = { scale: 0, transformOrigin: "50% 50%", ease: "back.out(2)", duration: 0.45 };

function personal(el, gsap) {
  const tl = loop(gsap);
  const slips = all(el, "[data-slip]");
  const ghosts = all(el, "[data-ghost]");
  const checks = all(el, "[data-check]");
  // Slip centres → return rows.
  const to = [
    { x: 214, y: 22 },
    { x: 214, y: -16 },
    { x: 214, y: -54 },
  ];
  tl.from(el.querySelector("[data-doc]"), {
    y: 20,
    autoAlpha: 0,
    duration: 0.6,
    ease: "power3.out",
  }).from(slips, { x: -40, autoAlpha: 0, stagger: 0.15, duration: 0.5, ease: "power3.out" }, 0.2);
  ghosts.forEach((g, i) => {
    const t = 1.2 + i * 0.75;
    tl.fromTo(
      g,
      { x: 0, y: 0, scale: 1, autoAlpha: 1, transformOrigin: "50% 50%" },
      {
        ...to[i],
        scale: 0.3,
        autoAlpha: 0,
        duration: 0.7,
        ease: "power2.in",
        immediateRender: false,
      },
      t,
    );
    tl.fromTo(
      checks[i],
      { scale: 0 },
      { scale: 1, transformOrigin: "50% 50%", ease: "back.out(2.5)", duration: 0.4 },
      t + 0.6,
    );
  });
  tl.fromTo(
    checks[3],
    { scale: 0 },
    { scale: 1, transformOrigin: "50% 50%", ease: "back.out(2.5)", duration: 0.4 },
    3.8,
  )
    .fromTo(
      el.querySelector("[data-progress]"),
      { scaleX: 0 },
      { scaleX: 1, transformOrigin: "0% 50%", duration: 1.1, ease: "power2.inOut" },
      3.4,
    )
    .fromTo(
      el.querySelector("[data-stamp]"),
      { autoAlpha: 0, scale: 1.8, transformOrigin: "50% 50%" },
      { autoAlpha: 1, scale: 1, duration: 0.45, ease: "back.out(2)" },
      4.6,
    )
    .to({}, { duration: 1.4 });
  return tl;
}

function cra(el, gsap) {
  const tl = loop(gsap);
  const lens = el.querySelector("[data-lens]");
  const hls = all(el, "[data-hl]");
  tl.from(
    el.querySelector("[data-letter]"),
    { y: 120, duration: 0.9, ease: "power3.out" },
    0.2,
  ).from(lens, { autoAlpha: 0, duration: 0.3 }, 1);
  hls.forEach((hl, i) => {
    const t = 1.1 + i * 0.4;
    tl.fromTo(
      lens,
      { x: -110, y: -58 + i * 20 },
      { x: 0, y: -58 + i * 20, duration: 0.4, ease: "power1.inOut", immediateRender: false },
      t,
    ).fromTo(
      hl,
      { scaleX: 0 },
      { scaleX: 1, transformOrigin: "0% 50%", duration: 0.4, ease: "power1.inOut" },
      t,
    );
  });
  tl.to(lens, { x: 0, y: 0, duration: 0.4, ease: "power2.out" }, 3.2)
    .from(
      el.querySelector("[data-panel]"),
      { x: 30, autoAlpha: 0, duration: 0.5, ease: "power3.out" },
      0.6,
    )
    .from(all(el, "[data-tick]"), { ...pop, stagger: 0.3 }, 3.3)
    .from(
      el.querySelector("[data-reply]"),
      { x: 60, autoAlpha: 0, duration: 0.6, ease: "power3.out" },
      4.4,
    )
    .to({}, { duration: 1.4 });
  return tl;
}

export const MOTION_BUILDERS = { personal, cra };
