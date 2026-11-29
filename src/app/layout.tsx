import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

// next/font downloads these at build time and serves them from our own domain,
// with size-matched fallbacks so text doesn't jump when the fonts finish loading.
// Each font exposes a CSS variable that globals.css uses as a design token.
const headingFont = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-heading",
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

const labelFont = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-label",
});

export const metadata: Metadata = {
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
