import { CONTACT, SOCIALS } from "@/components/layout/footer/content";

const day = (dayOfWeek, opens, closes) => ({
  "@type": "OpeningHoursSpecification",
  dayOfWeek,
  opens,
  closes,
});

// Business details for search engines, rendered on every page. Keep the hours in
// sync with the Contact us page and the Google Business Profile.
export const BUSINESS = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  "@id": "https://www.wadotax.ca/#business",
  name: "Wado Tax Services",
  url: "https://www.wadotax.ca/",
  telephone: CONTACT.phone,
  email: CONTACT.email,
  priceRange: "$$",
  logo: "https://www.wadotax.ca/brand/wadotax-logo.svg",
  image: "https://www.wadotax.ca/brand/wadotax-share.png",
  address: {
    "@type": "PostalAddress",
    streetAddress: CONTACT.address,
    addressLocality: "Toronto",
    addressRegion: "ON",
    postalCode: "M4C 1J7",
    addressCountry: "CA",
  },
  areaServed: ["Toronto", "Greater Toronto Area", "Ontario", "Canada"],
  openingHoursSpecification: [
    day("Monday", "10:00", "16:00"),
    day(["Tuesday", "Thursday"], "10:00", "18:00"),
    day("Saturday", "13:00", "18:00"),
  ],
  sameAs: SOCIALS.filter(({ label }) => label !== "WhatsApp").map(({ href }) =>
    href.replace(/#$/, ""),
  ),
};
