/**
 * Original walking cast for the Personal tax hero crowd: full-body line
 * figures in the homepage hero's style (navy outline, white skin and shirts,
 * yellow / navy clothing). The first four echo the homepage people.
 *
 * `personSvg(person, phase, palette)` returns one walk frame as an SVG string
 * (viewBox -10 -30 140 250, facing right, feet on y = 210; see SPRITE). Colours come from the
 * palette, so the same art renders inline with CSS variables (static
 * fallback) or as an image with resolved brand values (canvas).
 */

export const CAST = [
  {
    id: "consultant",
    hair: "curly",
    top: "blazer",
    tone: "yellow",
    legs: "navy",
    item: "briefcase",
  },
  { id: "analyst", hair: "ponytail", top: "vest", tone: "navy", legs: "navy", item: "tote" },
  {
    id: "retiree",
    hair: "bob",
    hairTone: "white",
    top: "sweater",
    tone: "yellow",
    legs: "navy",
    item: "coffee",
    pace: 0.85,
  },
  {
    id: "grandpa",
    hair: "side",
    hairTone: "white",
    glasses: true,
    top: "vest",
    tone: "navy",
    legs: "white",
    item: "folder",
    pace: 0.8,
  },
  {
    id: "student",
    hair: "cap",
    capTone: "yellow",
    top: "hoodie",
    tone: "white",
    legs: "navy",
    back: "backpack",
  },
  {
    id: "newcomer",
    hair: "scarf",
    top: "coat",
    tone: "yellow",
    legs: "navy",
    item: "suitcase",
    pace: 0.9,
  },
  { id: "child", hair: "short", top: "tee", tone: "yellow", legs: "navy", scale: 0.62, pace: 1.25 },
  { id: "parent", hair: "short", top: "jacket", tone: "navy", legs: "navy", item: "coffee" },
  {
    id: "senior",
    hair: "bun",
    hairTone: "white",
    top: "coat",
    tone: "navy",
    legs: "navy",
    item: "cane",
    pace: 0.6,
  },
  { id: "listener", hair: "short", top: "hoodie", tone: "yellow", legs: "navy", headphones: true },
  {
    id: "texter",
    hair: "long",
    top: "tee",
    tone: "white",
    skirt: "yellow",
    legs: "white",
    item: "phone",
  },
  {
    id: "courier",
    hair: "cap",
    capTone: "navy",
    top: "jacket",
    tone: "yellow",
    legs: "navy",
    back: "box",
    pace: 1.1,
  },
  {
    id: "manager",
    hair: "bun",
    top: "blazer",
    tone: "white",
    skirt: "navy",
    legs: "white",
    item: "folder",
  },
  {
    id: "teen",
    hair: "curly",
    top: "tee",
    tone: "navy",
    legs: "white",
    back: "backpackYellow",
    pace: 1.1,
  },
  {
    id: "hockey",
    hair: "toque",
    hatTone: "navy",
    top: "tee",
    tone: "yellow",
    legs: "navy",
    item: "stick",
    scale: 0.62,
    pace: 1.2,
  },
  {
    id: "commuter",
    hair: "toque",
    hatTone: "yellow",
    neckScarf: true,
    top: "jacket",
    tone: "navy",
    legs: "navy",
    back: "backpack",
  },
  {
    id: "engineer",
    hair: "turban",
    beard: true,
    top: "sweater",
    tone: "navy",
    legs: "white",
    item: "briefcase",
  },
  {
    id: "shopper",
    hair: "long",
    top: "sweater",
    tone: "white",
    legs: "navy",
    item: "bags",
    pace: 0.9,
  },
  { id: "rainy", hair: "short", top: "coat", tone: "white", legs: "navy", item: "umbrella" },
  {
    id: "elder",
    hair: "flatcap",
    hairTone: "white",
    beard: true,
    top: "jacket",
    tone: "yellow",
    legs: "navy",
    pace: 0.75,
  },
  { id: "dog", kind: "dog", pace: 1.1 },
];

const r = (n) => Math.round(n * 10) / 10;
const rad = (deg) => (deg * Math.PI) / 180;

const HIP = [60, 126];
const SHOULDER = [60, 78];
const LEG = 80;
const ARM = 50;
const GROUND = 210;

/** Sprite frame: every figure is drawn in this box, feet at y = 210. */
export const SPRITE = { x: -10, y: -30, w: 140, h: 250, feet: 0.96 };

function dogSvg(phase, c) {
  const s = Math.sin(phase * Math.PI * 2);
  const leg = (x, a) => {
    const ex = x + 16 * Math.sin(rad(a));
    const ey = 192 + 16 * Math.cos(rad(a));
    return `<path d="M${r(x)} 192L${r(ex)} ${r(ey)}" style="fill:none;stroke:${c.navy};stroke-width:4;stroke-linecap:round"/>`;
  };
  const bob = Math.abs(s) * 1.5;
  return [
    leg(34, -22 * s),
    leg(66, 22 * s),
    leg(38, 22 * s),
    leg(70, -22 * s),
    `<g transform="translate(0 ${r(bob)})">`,
    `<path d="M28 180q-10 -6 -8 -18" style="fill:none;stroke:${c.navy};stroke-width:3;stroke-linecap:round"/>`,
    `<rect x="26" y="174" width="50" height="20" rx="10" style="fill:${c.white};stroke:${c.navy};stroke-width:2.5"/>`,
    `<circle cx="44" cy="182" r="5" style="fill:${c.navy}"/>`,
    `<path d="M70 176l4 -10q10 -4 16 4l6 3q1 6 -6 7l-8 1z" style="fill:${c.white};stroke:${c.navy};stroke-width:2.5;stroke-linejoin:round"/>`,
    `<path d="M76 166q-4 10 2 12" style="fill:${c.navy};stroke:${c.navy};stroke-width:2"/>`,
    `<circle cx="86" cy="170" r="1.6" style="fill:${c.navy}"/><circle cx="96" cy="174" r="1.8" style="fill:${c.navy}"/>`,
    `<path d="M70 174l6 6" style="fill:none;stroke:${c.yellow};stroke-width:4"/>`,
    `</g>`,
  ].join("");
}

/** Head, hair, headwear and face, centred on (61, 40); used by both sprites. */
function headParts(person, c, shape, dot) {
  const parts = [];
  const hairTone = c[person.hairTone ?? "navy"];
  parts.push(dot(61, 40, 17, c.white, c.navy, 3));

  // Hair and headwear.
  const cap = "M44 38q0 -18 17 -19q16 0 17 14q-10 -6 -20 -3q-7 3 -9 14z";
  switch (person.hair) {
    case "curly":
      for (const [x, y] of [
        [46, 31],
        [50, 24],
        [57, 20],
        [65, 20],
        [72, 23],
        [77, 29],
        [44, 38],
        [46, 45],
      ])
        parts.push(dot(x, y, 6.5, hairTone, c.navy, 1.5));
      break;
    case "ponytail":
      parts.push(shape("M40 46q-8 10 -2 22q8 -6 8 -18z", hairTone));
      parts.push(shape(cap, hairTone));
      break;
    case "bob":
      parts.push(
        shape("M41 54q-6 -34 20 -35q20 0 18 18q-10 -8 -19 -4q-8 4 -7 22q-6 4 -12 -1z", hairTone),
      );
      parts.push(shape("M50 30q-4 8 -3 18", "none", c.navy, 1.8));
      break;
    case "side":
      parts.push(shape("M43 42q-2 -22 18 -23q18 0 18 15q-12 -9 -24 -4q-6 3 -8 14z", hairTone));
      parts.push(shape("M56 24q6 4 16 3", "none", c.navy, 1.8));
      break;
    case "bun":
      parts.push(dot(44, 25, 7, hairTone, c.navy, 2.5));
      parts.push(shape(cap, hairTone));
      break;
    case "long":
      parts.push(
        shape("M41 38q2 -19 20 -19q16 1 17 15q-10 -6 -19 -3q-7 4 -8 18v26q-8 2 -11 -6z", hairTone),
      );
      break;
    case "scarf":
      parts.push(
        shape(
          "M40 52q-7 -34 21 -35q22 1 19 22l-6 1q0 -12 -12 -12q-10 1 -9 18l4 16q-12 4 -17 -10z",
          c.navy,
        ),
      );
      break;
    case "cap":
      parts.push(shape(cap, c.navy));
      parts.push(shape("M44 32q2 -15 17 -15q14 0 16 12z", c[person.capTone]));
      parts.push(shape("M74 29l14 3l-14 3z", c[person.capTone]));
      break;
    case "toque":
    case "turban":
    case "flatcap":
      break;
    default:
      parts.push(shape(cap, hairTone));
  }
  if (person.hair === "toque") {
    const hat = c[person.hatTone ?? "yellow"];
    parts.push(shape("M43 37q0 -21 18 -21q17 0 17 19z", hat));
    parts.push(shape("M42 33q19 -6 37 0v6q-19 -6 -37 0z", c.white));
    parts.push(dot(60, 14, 5, hat, c.navy, 2.5));
  }
  if (person.hair === "turban") {
    parts.push(shape("M42 40q-3 -24 19 -24q20 0 18 20q-8 -6 -19 -5q-11 1 -18 9z", c.navy));
    parts.push(shape("M50 22q12 6 26 4", "none", c.white, 1.6));
  }
  if (person.hair === "flatcap") {
    parts.push(shape("M43 42q-2 -14 6 -16l4 14z", hairTone));
    parts.push(shape("M43 31q4 -13 19 -13q14 0 16 10l12 4q-16 4 -47 1z", c.navy));
  }
  if (person.beard) {
    parts.push(shape("M54 46q2 14 11 14q10 0 12 -11q-5 4 -10 3q-6 -1 -9 -6z", hairTone));
  }
  if (person.headphones) {
    parts.push(shape("M46 40q0 -24 16 -24q16 0 16 20", "none", c.yellow, 3.5));
    parts.push(shape("M45 35h7v12h-7z", c.navy, c.navy, 2));
  }

  // Face (three-quarter view, looking ahead).
  parts.push(dot(65, 40, 1.9, c.navy), dot(73, 40, 1.9, c.navy));
  parts.push(shape("M65 48q4 3 8 -1", "none", c.navy, 2));
  parts.push(shape("M49 40q-3 3 0 6", "none", c.navy, 2));
  if (person.glasses) {
    parts.push(
      `<g style="fill:none;stroke:${c.navy};stroke-width:1.8"><circle cx="65" cy="40" r="4.2"/><circle cx="74.5" cy="40" r="4.2"/><path d="M69.2 40h1.1M60.8 40h-6"/></g>`,
    );
  }
  return parts;
}

export function personSvg(person, phase, c) {
  const open = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${SPRITE.x} ${SPRITE.y} ${SPRITE.w} ${SPRITE.h}" width="${SPRITE.w * 2}" height="${SPRITE.h * 2}">`;
  if (person.kind === "dog") return `${open}${dogSvg(phase, c)}</svg>`;
  const shape = (d, fill, stroke = c.navy, sw = 3, extra = "") =>
    `<path d="${d}" style="fill:${fill};stroke:${stroke};stroke-width:${sw};stroke-linejoin:round;stroke-linecap:round"${extra}/>`;
  const dot = (x, y, rr, fill, stroke = "none", sw = 0) =>
    `<circle cx="${r(x)}" cy="${r(y)}" r="${rr}" style="fill:${fill};stroke:${stroke};stroke-width:${sw}"/>`;
  const limb = (x, y, len, deg, width, fill) => {
    const ex = x + len * Math.sin(rad(deg));
    const ey = y + len * Math.cos(rad(deg));
    const d = `M${r(x)} ${r(y)}L${r(ex)} ${r(ey)}`;
    const svg =
      `<path d="${d}" style="fill:none;stroke:${c.navy};stroke-width:${width + 5};stroke-linecap:round"/>` +
      `<path d="${d}" style="fill:none;stroke:${fill};stroke-width:${width};stroke-linecap:round"/>`;
    return { svg, ex, ey };
  };
  const tone = c[person.tone];
  const legTone = c[person.legs];
  const hairTone = c[person.hairTone ?? "navy"];

  // Walk cycle: legs swing opposite each other, arms opposite the legs.
  const s = Math.sin(phase * Math.PI * 2);
  const swing = 26 * s;
  const frontLegA = swing;
  const backLegA = -swing;
  const frontArmA = person.item === "cane" ? 16 : person.item === "umbrella" ? 150 : -swing * 0.8;
  const backArmA = person.item === "suitcase" ? -30 : swing * 0.8;
  // Lowest foot touches the ground, so the body dips mid-stride.
  const footY = HIP[1] + LEG * Math.cos(rad(Math.abs(swing)));
  const dy = GROUND - 4 - footY;

  const sleeve = person.top === "vest" || person.top === "tee" ? c.white : tone;
  const parts = [];

  // Things carried on the back sit behind everything.
  if (person.back === "backpack" || person.back === "backpackYellow") {
    const fill = person.back === "backpack" ? c.navy : c.yellow;
    parts.push(shape("M30 82h18v44h-18a4 4 0 0 1 -4 -4v-36a4 4 0 0 1 4 -4z", fill));
    parts.push(shape("M31 100h12", "none", person.back === "backpack" ? c.white : c.navy, 2));
  }
  if (person.back === "box") {
    parts.push(shape("M20 72h28v34h-28z", c.yellow));
    parts.push(shape("M20 84h28", "none", c.navy, 2));
  }

  // Back arm (with a rolling suitcase, when carried).
  const backArm = limb(SHOULDER[0] - 2, SHOULDER[1], ARM, backArmA, 9, sleeve);
  if (person.item === "suitcase") {
    const hx = backArm.ex;
    const hy = backArm.ey;
    parts.push(shape(`M${r(hx)} ${r(hy)}L${r(hx - 6)} ${r(GROUND - 52 - dy)}`, "none", c.navy, 3));
    const top = GROUND - 52 - dy;
    parts.push(shape(`M${r(hx - 26)} ${r(top)}h30v42h-30z`, c.white));
    parts.push(shape(`M${r(hx - 26)} ${r(top + 14)}h30`, "none", c.yellow, 5));
    parts.push(dot(hx - 20, top + 45, 3.5, c.navy));
    parts.push(dot(hx - 2, top + 45, 3.5, c.navy));
  }
  parts.push(backArm.svg, dot(backArm.ex, backArm.ey, 4.5, c.white, c.navy, 2.5));

  // Legs and shoes.
  for (const [x, a] of [
    [HIP[0] - 2, backLegA],
    [HIP[0] + 2, frontLegA],
  ]) {
    const leg = limb(x, HIP[1], LEG, a, 11, legTone);
    parts.push(leg.svg);
    parts.push(
      shape(`M${r(leg.ex - 6)} ${r(leg.ey + 1)}h13a3 3 0 0 1 0 6h-13z`, c.navy, c.navy, 2),
    );
  }
  if (person.skirt) {
    parts.push(shape("M44 120h32l7 44q-23 5 -46 0z", c[person.skirt]));
  }

  // Torso.
  const bottom = person.top === "coat" ? 168 : 132;
  parts.push(shape(`M41 77q19 -11 38 0l4 ${bottom - 77}q-23 5 -46 0z`, tone));
  if (person.top === "blazer" || person.top === "vest" || person.top === "coat") {
    parts.push(shape("M52 72l8 16l8 -16z", c.white));
    if (person.top === "blazer") parts.push(shape("M60 88v30", "none", c.navy, 2));
    if (person.top === "coat") parts.push(shape("M60 88v76", "none", c.navy, 2));
  }
  if (person.top === "vest") parts.push(dot(62, 100, 1.6, c.white), dot(62, 112, 1.6, c.white));
  if (person.top === "sweater" || person.top === "tee")
    parts.push(shape("M53 72q7 7 14 0", "none", c.navy, 2.5));
  if (person.top === "hoodie") {
    parts.push(shape("M42 74q-2 -16 12 -18l4 14z", tone));
    parts.push(shape("M58 80v14M64 80v12", "none", c.navy, 2));
  }
  if (person.top === "jacket") parts.push(shape("M61 74v56", "none", c.navy, 2));

  // Neck and head (head features are drawn 6 units lower via a group).
  parts.push(shape("M56 58h9v16h-9z", c.white, c.navy, 2.5));
  if (person.neckScarf) {
    parts.push(shape("M51 68q10 6 20 0v8q-10 5 -20 0z", c.yellow));
    parts.push(shape("M54 74l-3 18h7l2 -16z", c.yellow));
  }
  const bodyEnd = parts.length;
  parts.push(...headParts(person, c, shape, dot));

  const head = parts.splice(bodyEnd).join("");
  parts.push(`<g transform="translate(0 6)">${head}</g>`);

  // Front arm and anything held in that hand.
  const front = limb(SHOULDER[0] + 2, SHOULDER[1], ARM, frontArmA, 9, sleeve);
  if (person.top === "tee") {
    const sl = limb(SHOULDER[0] + 2, SHOULDER[1], 16, frontArmA, 11, tone);
    parts.push(front.svg, sl.svg);
  } else {
    parts.push(front.svg);
  }
  const hx = front.ex;
  const hy = front.ey;
  switch (person.item) {
    case "briefcase":
      parts.push(shape(`M${r(hx - 4)} ${r(hy + 3)}v-4h8v4`, "none", c.navy, 2.5));
      parts.push(shape(`M${r(hx - 11)} ${r(hy + 3)}h22v16h-22z`, c.navy, c.navy, 2.5));
      break;
    case "tote":
      parts.push(shape(`M${r(hx - 5)} ${r(hy + 6)}q5 -9 10 0`, "none", c.navy, 2));
      parts.push(shape(`M${r(hx - 9)} ${r(hy + 6)}h18l-2 18h-14z`, c.yellow));
      break;
    case "coffee":
      parts.push(shape(`M${r(hx - 4)} ${r(hy - 13)}h10l-1.5 13h-7z`, c.white, c.navy, 2.2));
      parts.push(shape(`M${r(hx - 4.5)} ${r(hy - 8)}h11`, "none", c.yellow, 4));
      break;
    case "folder":
      parts.push(shape(`M${r(hx - 3)} ${r(hy - 16)}h15v20h-15z`, c.yellow, c.navy, 2.2));
      parts.push(shape(`M${r(hx)} ${r(hy - 10)}h9M${r(hx)} ${r(hy - 5)}h6`, "none", c.navy, 1.6));
      break;
    case "phone":
      parts.push(shape(`M${r(hx - 1)} ${r(hy - 12)}h7v12h-7z`, c.navy, c.navy, 2));
      break;
    case "bags":
      parts.push(
        shape(
          `M${r(hx - 6)} ${r(hy + 6)}q4 -9 8 0M${r(hx + 2)} ${r(hy + 8)}q4 -8 8 0`,
          "none",
          c.navy,
          2,
        ),
      );
      parts.push(shape(`M${r(hx - 11)} ${r(hy + 6)}h14v20h-14z`, c.yellow));
      parts.push(shape(`M${r(hx)} ${r(hy + 8)}h13v15h-13z`, c.white));
      break;
    case "umbrella":
      parts.push(shape(`M${r(hx)} ${r(hy + 4)}V${r(hy - 30)}`, "none", c.navy, 2.5));
      parts.push(
        shape(
          `M${r(hx - 32)} ${r(hy - 28)}q32 -34 64 0q-8 -5 -16 0q-8 -5 -16 0q-8 -5 -16 0q-8 -5 -16 0z`,
          c.yellow,
        ),
      );
      break;
    case "stick":
      parts.push(
        shape(
          `M${r(hx - 2)} ${r(hy - 4)}L${r(hx + 22)} ${r(GROUND - 6 - dy)}h14`,
          "none",
          c.navy,
          3.5,
        ),
      );
      break;
    case "cane":
      parts.push(shape(`M${r(hx)} ${r(hy)}L${r(hx + 5)} ${r(GROUND - dy)}`, "none", c.navy, 3.5));
      parts.push(shape(`M${r(hx)} ${r(hy)}q0 -7 -7 -6`, "none", c.navy, 3.5));
      break;
    default:
  }
  parts.push(dot(hx, hy, 4.5, c.white, c.navy, 2.5));

  return `${open}<g transform="translate(0 ${r(dy)})">${parts.join("")}</g></svg>`;
}

/** Brand palette for inline (CSS variable) rendering. */
export const CSS_PALETTE = {
  navy: "var(--primary)",
  yellow: "var(--accent)",
  white: "var(--background)",
};

/** Sidewalk depth rows: lift is a fraction of the street band's height. */
export const ROWS = [
  { lift: 0, size: 1 },
  { lift: 0.075, size: 0.9 },
  { lift: 0.15, size: 0.8 },
];

/** Bust frame (upper body only): viewBox 0 0 160 170, head centre (80, 62). */
export const BUST = { w: 160, h: 170, headY: 58 };

/**
 * Upper-body portrait of a cast member, in the homepage hero's half-body
 * style: shoulders and chest with the outfit, optional crossed arms or a held
 * item, and the same head as the walking sprite, enlarged.
 */
export function bustSvg(person, c) {
  const shape = (d, fill, stroke = c.navy, sw = 3, extra = "") =>
    `<path d="${d}" style="fill:${fill};stroke:${stroke};stroke-width:${sw};stroke-linejoin:round;stroke-linecap:round"${extra}/>`;
  const dot = (x, y, rr, fill, stroke = "none", sw = 0) =>
    `<circle cx="${r(x)}" cy="${r(y)}" r="${rr}" style="fill:${fill};stroke:${stroke};stroke-width:${sw}"/>`;
  const tone = c[person.tone ?? "white"];
  const parts = [];
  const torso = "M6 172Q8 124 50 112H110Q152 124 154 172Z";

  // Back hair that falls behind the shoulders.
  if (person.hair === "long" || person.hair === "scarf") {
    parts.push(shape("M46 70Q40 120 54 128H106Q118 112 112 70Z", c.navy));
  }
  // Hood behind the neck.
  if (person.top === "hoodie") parts.push(shape("M46 118Q40 88 80 88Q120 88 114 118Z", tone));

  // Torso and outfit.
  if (person.top === "vest") {
    parts.push(shape(torso, c.white));
    parts.push(shape("M40 172L46 114H62L80 146L98 114H114L120 172Z", tone));
    parts.push(dot(80, 154, 2.4, c.white), dot(80, 166, 2.4, c.white));
  } else {
    parts.push(shape(torso, tone));
  }
  parts.push(shape("M68 84H92V118H68Z", c.white, c.navy, 3));
  switch (person.top) {
    case "blazer":
    case "coat":
      parts.push(shape("M62 112L80 142L98 112Z", c.white));
      parts.push(shape("M62 112L72 156M98 112L88 156", "none", c.navy, 2.5));
      if (person.top === "blazer") parts.push(dot(90, 162, 2.2, c.navy));
      break;
    case "vest":
      parts.push(shape("M62 112L80 140L98 112", "none", c.navy, 2.5));
      break;
    case "jacket":
      parts.push(shape("M66 112L80 124L94 112M80 124V172", "none", c.navy, 2.5));
      break;
    case "hoodie":
      parts.push(shape("M66 114Q80 126 94 114", "none", c.navy, 2.5));
      parts.push(shape("M72 122V140M88 122V138", "none", c.navy, 2));
      break;
    default:
      parts.push(shape("M64 112Q80 128 96 112", "none", c.navy, 2.5));
  }
  if (person.neckScarf) parts.push(shape("M64 108Q80 120 96 108V118Q80 130 64 118Z", c.yellow));
  if (person.back === "backpack" || person.back === "backpackYellow") {
    const strap = person.back === "backpack" ? c.navy : c.yellow;
    parts.push(shape("M50 114L44 172M110 114L116 172", "none", strap, 6));
  }

  // Arms crossed, or a held item in front of the chest.
  const sleeve = person.top === "vest" || person.top === "tee" ? c.white : tone;
  const held = { folder: 1, coffee: 1, phone: 1, briefcase: 1, bags: 1, tote: 1 }[person.item];
  if (held) {
    parts.push(shape("M34 172L62 150M126 172L98 150", "none", c.navy, 20));
    parts.push(shape("M34 172L62 150M126 172L98 150", "none", sleeve, 14));
    if (person.item === "coffee") {
      parts.push(shape("M72 128H90L87 156H75Z", c.white));
      parts.push(shape("M73 138H89", "none", c.yellow, 6));
    } else if (person.item === "phone") {
      parts.push(shape("M73 128H89V158H73Z", c.navy));
    } else {
      parts.push(shape("M60 124H100V158H60Z", c.yellow));
      parts.push(shape("M68 134H92M68 142H88M68 150H82", "none", c.navy, 2));
    }
    parts.push(dot(64, 152, 7, c.white, c.navy, 2.5), dot(96, 152, 7, c.white, c.navy, 2.5));
  } else if (person.top !== "hoodie") {
    // Crossed arms: two forearms, the right one on top.
    for (const d of ["M128 164L52 148", "M32 162L108 148"]) {
      parts.push(shape(d, "none", c.navy, 22), shape(d, "none", sleeve, 16));
    }
    parts.push(dot(50, 148, 7.5, c.white, c.navy, 2.5), dot(110, 148, 7.5, c.white, c.navy, 2.5));
  }

  // Head, enlarged from the walking sprite.
  parts.push(
    `<g transform="translate(80 ${BUST.headY}) scale(1.8) translate(-61 -40)">${headParts(person, c, shape, dot).join("")}</g>`,
  );

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${BUST.w} ${BUST.h}" width="${BUST.w * 2}" height="${BUST.h * 2}">${parts.join("")}</svg>`;
}
