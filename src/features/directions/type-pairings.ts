import {
  Archivo_Black,
  Bebas_Neue,
  DM_Sans,
  Fraunces,
  IBM_Plex_Sans,
  Inter,
  Lora,
  Nunito,
  Playfair_Display,
  Righteous,
  Space_Grotesk,
  Work_Sans,
} from "next/font/google";
import type { TypePairing } from "./direction-schema";

/*
 * Real font pairings a direction can suggest. next/font serves the files from
 * our own domain, so visitors' browsers never contact Google. preload is off:
 * a font downloads only when a type card actually shows it.
 */
// next/font needs each call's options written out in full, so they repeat.

const fraunces = Fraunces({ subsets: ["latin"], weight: "700", preload: false, display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], weight: "400", preload: false, display: "swap" });
const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  preload: false,
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], weight: "400", preload: false, display: "swap" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: "700",
  preload: false,
  display: "swap",
});
const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: "400",
  preload: false,
  display: "swap",
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: "700",
  preload: false,
  display: "swap",
});
const lora = Lora({ subsets: ["latin"], weight: "400", preload: false, display: "swap" });
const bebas = Bebas_Neue({ subsets: ["latin"], weight: "400", preload: false, display: "swap" });
const nunito = Nunito({ subsets: ["latin"], weight: "400", preload: false, display: "swap" });
const righteous = Righteous({ subsets: ["latin"], weight: "400", preload: false, display: "swap" });
const workSans = Work_Sans({ subsets: ["latin"], weight: "400", preload: false, display: "swap" });

type Font = { name: string; className: string };

export const typePairings = {
  "warm-serif": {
    feel: "warm, soft, nostalgic",
    heading: { name: "Fraunces", className: fraunces.className },
    body: { name: "DM Sans", className: dmSans.className },
  },
  "bold-sans": {
    feel: "bold, loud, confident",
    heading: { name: "Archivo Black", className: archivoBlack.className },
    body: { name: "Inter", className: inter.className },
  },
  "modern-tech": {
    feel: "modern, techy, precise",
    heading: { name: "Space Grotesk", className: spaceGrotesk.className },
    body: { name: "IBM Plex Sans", className: plexSans.className },
  },
  "elegant-editorial": {
    feel: "elegant, premium, editorial",
    heading: { name: "Playfair Display", className: playfair.className },
    body: { name: "Lora", className: lora.className },
  },
  "poster-condensed": {
    feel: "punchy, poster-like, energetic",
    heading: { name: "Bebas Neue", className: bebas.className },
    body: { name: "Nunito", className: nunito.className },
  },
  "retro-fun": {
    feel: "retro, playful, friendly",
    heading: { name: "Righteous", className: righteous.className },
    body: { name: "Work Sans", className: workSans.className },
  },
} satisfies Record<TypePairing, { feel: string; heading: Font; body: Font }>;
