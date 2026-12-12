// DRAFT COPY: new section (the old site has no equivalent). The situations,
// help and outcomes need client confirmation before going live.
// Service destinations are the verified wadotax.ca service pages.

export const WHO_HEADING = {
  eyebrow: "Who we help",
  title: ["Tax help that fits ", "your situation."],
};

export const WHO_INTRO = [
  "Whether you file for yourself, work for yourself or run a corporation, good tax support starts with understanding where you are and what you need to get right.",
  "See how we help each of them, from the first conversation to a return filed on time.",
];

// Owner-approved illustration generated from the supplied advisor portrait
// and the site's hero style. Set to null to use the original SVG TeamDoodle.
export const WHO_ILLUSTRATION = {
  src: "/illustrations/who-we-help-team.png",
  width: 1672,
  height: 941,
};

// Card photos supplied by the owner (2026-12-09) in /public/who-we-help/,
// cropped to 16:10 by CSS. image: null falls back to the service icon.
export const WHO_CARDS = [
  {
    id: "individuals",
    icon: "personal",
    title: "Individuals & families",
    situation:
      "Slips, receipts, credits and deadlines arrive every year, and it’s easy to miss something you’re entitled to.",
    help: "We prepare and file your personal return, check the credits and deductions that apply to you, and explain the result.",
    outcome:
      "A return filed correctly and on time, with a clear picture of your refund or balance.",
    href: `/our-services/personal-tax-returns`,
    image: "/who-we-help/individuals.jpg",
    imageAlt: "A tax advisor talking through a return with a smiling couple and their baby",
  },
  {
    id: "self-employed",
    icon: "business",
    title: "Self-employed & small business",
    situation:
      "Business income, expenses and GST/HST sit alongside your personal taxes, often with little time to keep track.",
    help: "We organize your books, prepare your business return and handle GST/HST filing, so the numbers line up.",
    outcome: "Organized records all year and fewer surprises when it’s time to file.",
    href: `/our-services/business-tax-returns`,
    image: "/who-we-help/self-employed.jpg",
    imageAlt:
      "A couple at their kitchen table working through business tax papers with a calculator and laptop",
  },
  {
    id: "corporations",
    icon: "corporate",
    title: "Corporations",
    situation:
      "Corporate returns, year-end reporting and CRA correspondence come with strict rules and deadlines.",
    help: "We prepare your corporate return and year-end reporting, and help you respond to CRA notices and reviews.",
    outcome: "Compliance handled on schedule, with support when the CRA has questions.",
    href: `/our-services/corporate-tax-returns`,
    image: "/who-we-help/corporations.jpg",
    imageAlt: "Corporate tax documents with charts, a checklist and a calculator on a desk",
  },
];

export const WHO_LABELS = {
  situation: "The situation",
  help: "How we help",
  outcome: "What you get",
};

export const WHO_NOTE =
  "Services are delivered by Wado Tax Service Inc. Each link opens the full service page.";
