import createNextIntlPlugin from "next-intl/plugin";
/** @type {import('next').NextConfig} */
const nextConfig = {
  // The old site's booking page. Keep the destination in sync with BOOKING in
  // src/components/sections/hero/content.js.
  async redirects() {
    return [
      {
        source: "/book-call",
        destination:
          "https://outlook.office365.com/book/WadoTaxServices3@wadotravel.com/?ismsaljsauthenabled=true",
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return [
      { source: "/", destination: "/en" },
      {
        source: "/:page(about-us|blog|contact-us|privacy-policy|terms-of-service)",
        destination: "/en/:page",
      },
      { source: "/our-services/:slug", destination: "/en/our-services/:slug" },
      { source: "/blog/:slug", destination: "/en/blog/:slug" },
      { source: "/politique-de-confidentialite", destination: "/fr/privacy-policy" },
      { source: "/conditions-de-service", destination: "/fr/terms-of-service" },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default createNextIntlPlugin()(nextConfig);
