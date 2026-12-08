import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

// next/font downloads these at build time and serves them from our own domain,
// with size-matched fallbacks so text doesn't jump when the fonts finish loading.
// Each font exposes a CSS variable that the Tailwind theme in globals.css maps
// to font-heading, font-body and font-label.
const headingFont = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-bricolage",
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const labelFont = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-plex-mono",
});

// Link previews need full URLs. Vercel sets VERCEL_PROJECT_PRODUCTION_URL at
// build time; locally the dev server address is used.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : `http://localhost:${process.env.PORT ?? 3000}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Mood for Thought",
  description: "Turn a rough idea into a creative direction.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${bodyFont.variable} ${labelFont.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
