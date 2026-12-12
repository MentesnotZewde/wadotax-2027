// Service titles, descriptions and destinations come from the
// wadotax.ca homepage services section (checked 2026-12-08). Source typos are
// corrected ("planning ,", "income,expenses", "inthroughout").
// The section heading is shortened at the owner's request.

export const SERVICES_HEADING = {
  eyebrow: "We are here for your tax support",
  title: "Tax help, made simple.",
};

// DRAFT COPY: the old site has no intro or closing text for this section.
// Needs client confirmation before going live.
export const SERVICES_INTRO = {
  lead: ["Tax help for ", "every stage", " of your income."],
  body: "From your personal return to corporate filings and CRA letters, we prepare, file and explain each step, so you always know where you stand.",
};

export const SERVICES = [
  {
    icon: "personal",
    title: "Personal Tax Filing",
    body: "Professional preparation and filing of your personal tax return, guide to maximize your refund.",
    href: `/our-services/personal-tax-returns`,
  },
  {
    icon: "business",
    title: "Business Tax Services",
    body: "Personalized tax planning, return preparation, and filing for small business owners and freelancers.",
    href: `/our-services/business-tax-returns`,
  },
  {
    icon: "corporate",
    title: "Corporate Tax Services",
    body: "Expert support for corporate tax compliance reporting, and strategy for Canadian businesses.",
    href: `/our-services/corporate-tax-returns`,
  },
  {
    icon: "books",
    title: "Bookkeeping & Reporting",
    body: "Monthly bookkeeping, expense tracking and financial reporting - so your tax data stays organized all year.",
    href: `/our-services/bookkeeping-services`,
  },
  {
    icon: "drive",
    title: "Drive Tax Service",
    body: "Specialized help for Uber, Lyft, delivery drivers and gig workers to manage income, expenses, and deductions.",
    href: `/our-services/drivetax-services`,
  },
  {
    icon: "cra",
    title: "CRA Support & Audit Assistance",
    body: "Help with CRA notices, reassessments, and audit support - we stand with you throughout the process.",
    href: `/our-services/cra-support`,
  },
];

// DRAFT COPY (closing callout). Destinations are verified old-site links.
export const SERVICES_CALLOUT = {
  text: "You don’t need to know which service fits. Tell us what’s going on, and we’ll point you to the right help.",
  cta: "Book appointment",
};

export const SERVICES_MORE = {
  prefix: "Need GST/HST filing?",
  label: "Explore more services",
  href: `/our-services/gst-hst-service`,
};
