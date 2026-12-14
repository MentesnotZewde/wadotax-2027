import createNextIntlPlugin from "next-intl/plugin";
/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      { source: "/", destination: "/en" },
      {
        source: "/:page(about-us|blog|contact-us|privacy-policy|terms-of-service)",
        destination: "/en/:page",
      },
      { source: "/our-services/:slug", destination: "/en/our-services/:slug" },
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
