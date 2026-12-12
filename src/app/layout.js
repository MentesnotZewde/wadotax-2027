import { Lexend } from "next/font/google";
import SiteLoader from "@/components/site-loader/SiteLoader";
import { INTRO_SCRIPT } from "@/components/site-loader/constants";
import Footer from "@/components/layout/footer/Footer";
import SiteHeader from "@/components/site-header/SiteHeader";
import "./globals.css";

// Variable font: all weights 100–900 ship in a single file.
const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const metadata = {
  title: "Wado Tax Services",
  description: "Wado Tax Service Inc. — professional tax preparation and accounting services.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${lexend.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Marks <html> before paint when the intro already played this visit. */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </head>
      <body id="top" className="flex min-h-full flex-col font-sans">
        <noscript>
          <style>{"[data-site-loader]{display:none}"}</style>
        </noscript>
        <SiteLoader />
        <SiteHeader />
        {children}
        <Footer />
      </body>
    </html>
  );
}
