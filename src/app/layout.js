import { Lexend } from "next/font/google";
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
    <html lang="en" className={`${lexend.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
