// Content and geometry for "The WadoTax ecosystem".

export const ECOSYSTEM_HEADING = {
  title: "The WadoTax ecosystem",
  description: "From your first message to your completed tax return.",
};

export const SERVICES = [
  { id: "personal", label: "Personal income tax" },
  { id: "drive", label: "DriveTax" },
  { id: "business", label: "Small business tax" },
  { id: "corporate", label: "Corporate tax" },
  { id: "gst", label: "GST/HST" },
];

// Left: two tile groups. Each tile lists the faces it cycles through.
// kind: brand (BRANDS key), text (readable label, no logo available), icon (lucide).
export const GROUPS = [
  {
    id: "reach",
    label: "Reach us",
    tiles: [
      {
        id: "a1",
        faces: [
          { kind: "brand", brand: "whatsapp" },
          { kind: "icon", icon: "chat", label: "Conversation" },
        ],
      },
      {
        id: "a2",
        faces: [
          { kind: "icon", icon: "phone", label: "Phone" },
          { kind: "icon", icon: "office", label: "Visit our office" },
        ],
      },
      {
        id: "a3",
        faces: [
          { kind: "icon", icon: "sms", label: "SMS" },
          { kind: "icon", icon: "booking", label: "Book online" },
        ],
      },
      {
        id: "a4",
        faces: [
          { kind: "icon", icon: "website", label: "Website" },
          { kind: "icon", icon: "email", label: "Email" },
        ],
      },
    ],
  },
  {
    id: "records",
    label: "Drivers & records",
    tiles: [
      {
        id: "b1",
        faces: [
          { kind: "brand", brand: "uber" },
          { kind: "icon", icon: "mileage", label: "Mileage log" },
        ],
      },
      {
        id: "b2",
        faces: [
          { kind: "brand", brand: "lyft" },
          { kind: "icon", icon: "expenses", label: "Vehicle expenses" },
        ],
      },
      {
        id: "b3",
        faces: [
          { kind: "brand", brand: "ubereats" },
          { kind: "brand", brand: "doordash" },
        ],
      },
      {
        id: "b4",
        faces: [
          { kind: "text", label: "Skip" },
          { kind: "text", label: "Amazon Flex" },
          { kind: "text", label: "Hopp" },
        ],
      },
      {
        id: "b5",
        faces: [
          { kind: "icon", icon: "camera", label: "Camera" },
          { kind: "icon", icon: "odometer", label: "Odometer photo" },
        ],
      },
      {
        id: "b6",
        faces: [
          { kind: "text", label: "T4", sub: "slip" },
          { kind: "icon", icon: "records", label: "Tax records" },
        ],
      },
      {
        id: "b7",
        faces: [
          { kind: "icon", icon: "receipts", label: "Receipts" },
          { kind: "icon", icon: "folder", label: "Organized records" },
        ],
      },
      {
        id: "b8",
        faces: [
          { kind: "icon", icon: "invoices", label: "Invoices" },
          { kind: "icon", icon: "bookkeeping", label: "Bookkeeping" },
        ],
      },
    ],
  },
];
// Bottom: workflow.
export const STEPS = [
  { id: "prepare", n: "01", label: "Prepare" },
  { id: "review", n: "02", label: "Review" },
  { id: "approve", n: "03", label: "Approve" },
  { id: "file", n: "04", label: "File" },
];
// Right: outcomes.
export const OUTCOMES = [
  {
    id: "documents",
    icon: "prepared",
    title: "Prepared tax documents",
    sub: "Ready for your review",
  },
  {
    id: "confirmation",
    icon: "confirmation",
    title: "Filing confirmation",
    sub: "After you approve and we file",
  },
  {
    id: "benefits",
    icon: "benefits",
    title: "Credits & benefits",
    sub: "Eligibility review",
  },
];
// ---------------------------------------------------------------------------
// Geometry. Two design spaces draw the same structure: "d" (1200 × 650) for
// screens from 1024px and "m" (360 × 328) for smaller screens. Node boxes and
// connector paths share these numbers, so lines always meet their cards.

const LAYOUT_SPECS = {
  d: {
    W: 1200,
    H: 650,
    R: 12,
    services: {
      personal: [254, 44, 180, 44],
      drive: [442, 44, 92, 44],
      business: [542, 44, 172, 44],
      corporate: [722, 44, 132, 44],
      gst: [862, 44, 84, 44],
    },
    bar: [244, 34, 712, 64],
    hub: [515, 280, 170, 124],
    tile: 60,
    gap: 10,
    pad: 12,
    head: 30,
    groups: { reach: [30, 140], records: [30, 292] },
    groupEntry: { reach: 312, records: 372 },
    groupJunction: 470,
    outcomeX: 900,
    outcomeW: 270,
    outcomeH: 66,
    outcomeY: [236, 316, 396],
    outcomeExit: [312, 349, 384],
    outcomeJunction: 792,
    steps: { x: [266, 442, 618, 794], y: 560, w: 140, h: 46 },
    workflowTurn: 490,
    serviceTurn: 170,
    labels: { services: [244, 6], outcomes: [900, 206], workflow: [60, 573, 190] },
  },
  m: {
    W: 360,
    H: 328,
    R: 6,
    services: {
      personal: [12, 22, 90, 24],
      drive: [106, 22, 44, 24],
      business: [154, 22, 86, 24],
      corporate: [244, 22, 65, 24],
      gst: [313, 22, 41, 24],
    },
    bar: [3, 14, 354, 40],
    hub: [176, 136, 56, 76],
    tile: 34,
    gap: 4,
    pad: 6,
    head: 18,
    groups: { reach: [0, 84], records: [0, 160] },
    groupEntry: { reach: 156, records: 192 },
    groupJunction: 168,
    outcomeX: 248,
    outcomeW: 112,
    outcomeH: 46,
    outcomeY: [97, 151, 205],
    outcomeExit: [156, 174, 192],
    outcomeJunction: 240,
    steps: { x: [10, 96, 182, 268], y: 290, w: 82, h: 34 },
    workflowTurn: 274,
    serviceTurn: null,
    labels: { services: [4, -2], outcomes: [248, 80], workflow: [214, 262, 146] },
  },
};

function buildLayout(key) {
  const L = LAYOUT_SPECS[key];
  const R = L.R;
  const [hx, hy, hw, hh] = L.hub;
  const hubCx = hx + hw / 2;
  const groupW = 4 * L.tile + 3 * L.gap + 2 * L.pad;
  const groups = Object.fromEntries(
    GROUPS.map((g) => {
      const [x, y] = L.groups[g.id];
      const rows = Math.ceil(g.tiles.length / 4);
      const h = L.head + L.pad + rows * (L.tile + L.gap) - L.gap + L.pad;
      return [g.id, { x, y, w: groupW, h, cy: y + L.head + (h - L.head) / 2 }];
    }),
  );
  const services = Object.fromEntries(
    Object.entries(L.services).map(([id, [x, y, w, h]]) => [id, { x, y, w, h }]),
  );
  const outcomes = Object.fromEntries(
    OUTCOMES.map((o, i) => [
      o.id,
      { x: L.outcomeX, y: L.outcomeY[i], w: L.outcomeW, h: L.outcomeH },
    ]),
  );
  const steps = Object.fromEntries(
    STEPS.map((s, i) => [s.id, { x: L.steps.x[i], y: L.steps.y, w: L.steps.w, h: L.steps.h }]),
  );

  // Elbow: horizontal from (x0, y0), turn at jx, horizontal into (x1, y1).
  const elbow = (x0, y0, jx, x1, y1) => {
    if (Math.abs(y1 - y0) < 1) return `M${x0} ${y0} H${x1}`;
    const d = y1 > y0 ? 1 : -1;
    return `M${x0} ${y0} H${jx - R} Q${jx} ${y0} ${jx} ${y0 + d * R} V${y1 - d * R} Q${jx} ${y1} ${jx + R} ${y1} H${x1}`;
  };

  const serviceRoute = (s) => {
    const top = s.y + s.h;
    if (L.serviceTurn === null) return `M${hubCx} ${hy} V${L.bar[1] + L.bar[3]}`;
    const cx = s.x + s.w / 2;
    const t = L.serviceTurn;
    const d = cx < hubCx ? -1 : 1;
    return `M${hubCx} ${hy} V${t + R} Q${hubCx} ${t} ${hubCx + d * R} ${t} H${cx - d * R} Q${cx} ${t} ${cx} ${t - R} V${top}`;
  };

  const first = steps.prepare;
  const prepareCx = first.x + first.w / 2;
  const t = L.workflowTurn;
  const routes = {
    ...Object.fromEntries(
      Object.entries(services).map(([id, s]) => [`service-${id}`, serviceRoute(s)]),
    ),
    ...Object.fromEntries(
      GROUPS.map((g) => {
        const b = groups[g.id];
        return [`group-${g.id}`, elbow(b.x + b.w, b.cy, L.groupJunction, hx, L.groupEntry[g.id])];
      }),
    ),
    ...Object.fromEntries(
      OUTCOMES.map((o, i) => {
        const b = outcomes[o.id];
        return [
          `outcome-${o.id}`,
          elbow(hx + hw, L.outcomeExit[i], L.outcomeJunction, L.outcomeX, b.y + b.h / 2),
        ];
      }),
    ),
    "workflow-start": `M${hubCx} ${hy + hh} V${t - R} Q${hubCx} ${t} ${hubCx - R} ${t} H${prepareCx + R} Q${prepareCx} ${t} ${prepareCx} ${t + R} V${first.y}`,
    ...Object.fromEntries(
      STEPS.slice(1).map((s, i) => {
        const prev = steps[STEPS[i].id];
        const cur = steps[s.id];
        return [`step-${s.id}`, `M${prev.x + prev.w} ${cur.y + cur.h / 2} H${cur.x}`];
      }),
    ),
  };

  const [lsx, lsy] = L.labels.services;
  const [lox, loy] = L.labels.outcomes;
  const [lwx, lwy, lww] = L.labels.workflow;
  return {
    W: L.W,
    H: L.H,
    hub: { x: hx, y: hy, w: hw, h: hh },
    bar: { x: L.bar[0], y: L.bar[1], w: L.bar[2], h: L.bar[3] },
    groups,
    services,
    outcomes,
    steps,
    routes,
    labels: {
      services: { x: lsx, y: lsy },
      outcomes: { x: lox, y: loy },
      workflow: { x: lwx, y: lwy, w: lww },
    },
    junction: L.groupJunction,
  };
}

export const LAYOUTS = { d: buildLayout("d"), m: buildLayout("m") };

// Inline CSS variables for one node in both layouts.
export function place(get) {
  const style = {};
  for (const [key, prefix] of [
    ["d", ""],
    ["m", "m"],
  ]) {
    const b = get(LAYOUTS[key]);
    if (!b) continue;
    for (const p of ["x", "y", "w", "h"]) if (b[p] !== undefined) style[`--${prefix}${p}`] = b[p];
  }
  return style;
}

// Label chips on the two left connectors (desktop only; centre x, y).
export const LINK_CHIPS = [
  { id: "messages", label: "Messages", group: "reach" },
  { id: "documents", label: "Documents", group: "records" },
].map((chip) => {
  const b = LAYOUTS.d.groups[chip.group];
  return { ...chip, x: (b.x + b.w + LAYOUTS.d.junction) / 2, y: b.cy };
});

// Captions for the looping story (aria-hidden; the diagram itself is listed
// for assistive technology). The first line is also the static caption.
export const CAPTIONS = {
  rest: "Every message, record and return connects to one WadoTax team.",
  chat: "WhatsApp → conversation → WadoTax",
  drive: "Uber → camera → odometer photo → DriveTax",
  odometer: "A parked odometer photo supports your mileage log. It doesn't replace it.",
  personal: "T4 slip → secure collection → personal income tax",
  business: "Receipts and invoices → bookkeeping → business tax",
  workflow: "WadoTax → prepare → review → you approve → file",
};
