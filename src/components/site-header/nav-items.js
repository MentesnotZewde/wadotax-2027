import { SERVICES, SERVICES_MORE } from "@/components/sections/services/content";

export const NAV_ITEMS = [
  // "#top" (the <body> id) scrolls up without reloading the page and replaying the loader.
  { label: "Home", href: "/#top" },
  { label: "Services", href: "/#services", dropdown: true },
  { label: "About us", href: "/about-us" },
  { label: "Contact us", href: "/contact-us" },
  { label: "Blog", href: "/blog" },
];

export const SERVICE_LINKS = SERVICES.map(({ title, href }) => ({ label: title, href }));

// The desktop Services dropdown also lists GST/HST, as the old site's menu does.
export const DROPDOWN_LINKS = [
  ...SERVICE_LINKS,
  { label: "GST/HST Filing & Support", href: SERVICES_MORE.href },
];
