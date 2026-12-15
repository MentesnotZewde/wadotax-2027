import { SeasonalProvider, Decor } from "@/components/seasonal/Seasonal";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { locales } from "@/i18n/routes";
import { Lexend } from "next/font/google";
import SiteLoader from "@/components/site-loader/SiteLoader";
import { INTRO_SCRIPT } from "@/components/site-loader/constants";
import Footer from "@/components/layout/footer/Footer";
import SiteHeader from "@/components/site-header/SiteHeader";
import { BUSINESS } from "@/data/business";
import "../globals.css";

// Variable font: all weights 100–900 ship in a single file.
const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const metadata = {
  metadataBase: new URL("https://www.wadotax.ca"),
  title: "Wado Tax Services",
  description: "Wado Tax Service Inc. — professional tax preparation and accounting services.",
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
export default async function RootLayout({ children, params }) {
  const { locale } = await params;
  if (!locales.includes(locale)) notFound();
  setRequestLocale(locale);
  return (
    <html
      lang={locale + "-CA"}
      className={`${lexend.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Marks <html> before paint when the intro already played this visit. */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(BUSINESS).replace(/</g, "\\u003c") }}
        />
      </head>
      <body id="top" className="flex min-h-full flex-col font-sans">
        <noscript>
          <style>{"[data-site-loader]{display:none}"}</style>
        </noscript>
        <NextIntlClientProvider locale={locale} messages={{}}>
          <SeasonalProvider>
            <SiteLoader />
            <SiteHeader />
            {children}
            <Decor slot="footer.edge" />
            <Decor slot="footer.city" />
            <Decor slot="footer.ground" />
            <Footer />
          </SeasonalProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
