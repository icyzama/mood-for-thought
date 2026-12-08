import type { Direction } from "./direction-schema";

/** Hand-written directions for an example bakery, shown before a visitor has a brief. */
export const sampleDirections: Direction[] = [
  {
    id: "sunday-morning",
    theme: "yellow",
    title: "Sunday Morning",
    mood: "Warm / Nostalgic",
    headline: ["GOOD", "MORNING"],
    description: "Soft nostalgia, sunlit mornings, and the comfort of something made by hand.",
    subtitle: "A bakery that feels like the best part of the weekend.",
    mobileSubtitle: "The best part of the weekend, made into a bakery brand.",
    paletteMood: "Sunlit / Fresh / Human",
    palette: [
      { name: "Golden yellow", hex: "#f7c945", role: "primary" },
      { name: "Clay orange", hex: "#f08c5a", role: "accent" },
      { name: "Warm cream", hex: "#fffdf6", role: "background" },
      { name: "Ink black", hex: "#171513", role: "text" },
    ],
    typePairing: "warm-serif",
    typeTitle: "Friendly, chunky type",
    typeDescription: "A type style with warmth and character.",
    feeling:
      "The smell of bread before the street wakes up. Familiar, generous, and quietly joyful.",
    shortFeeling: "Familiar, generous, quietly joyful.",
    guidance:
      "The warm palette and inviting type make the bakery feel local and personal. Keep layouts roomy so the brand still feels modern.",
    searchTerms: ["sunlit bakery", "handmade bread", "vintage hand lettering", "morning light"],
  },
  {
    id: "counter-culture",
    theme: "pink",
    title: "Counter Culture",
    mood: "Bold / Playful",
    headline: ["BAKE", "SOME", "NOISE"],
    description: "Big personality, bright contrast, and a bakery that refuses to blend in.",
    subtitle: "A bakery with the energy of a gig poster.",
    mobileSubtitle: "A bakery with the energy of a gig poster.",
    paletteMood: "Bright / Playful / Loud",
    palette: [
      { name: "Hot pink", hex: "#f45aa0", role: "primary" },
      { name: "Cobalt blue", hex: "#3863db", role: "secondary" },
      { name: "Golden yellow", hex: "#f7c945", role: "accent" },
      { name: "Ink black", hex: "#171513", role: "text" },
    ],
    typePairing: "bold-sans",
    typeTitle: "Big, punchy lettering",
    typeDescription: "Oversized type with a poster-like rhythm.",
    feeling:
      "The rush of finding a favorite new spot. Bright, cheeky, and impossible to walk past.",
    shortFeeling: "Bright, cheeky, impossible to miss.",
    guidance:
      "Hot pink and cobalt blue give the bakery a confident street presence. Use short copy and bold stickers on packaging so the strongest message lands first.",
    searchTerms: ["gig poster", "bold sticker design", "neon bakery sign", "street poster type"],
  },
  {
    id: "the-good-garden",
    theme: "green",
    title: "The Good Garden",
    mood: "Fresh / Organic",
    headline: ["GROWN", "WITH", "LOVE"],
    description: "Fresh ingredients, easy optimism, and a little neighborhood charm.",
    subtitle: "A bakery that puts its ingredients front and center.",
    mobileSubtitle: "A bakery that puts its ingredients front and center.",
    paletteMood: "Fresh / Simple / Optimistic",
    palette: [
      { name: "Mint green", hex: "#51c59d", role: "primary" },
      { name: "Warm cream", hex: "#fffdf6", role: "background" },
      { name: "Golden yellow", hex: "#f7c945", role: "accent" },
      { name: "Ink black", hex: "#171513", role: "text" },
    ],
    typePairing: "retro-fun",
    typeTitle: "Open, easygoing type",
    typeDescription: "Clear letterforms with room to breathe.",
    feeling:
      "A morning at the market. Fresh ingredients, simple rituals, and a friendly face behind the counter.",
    shortFeeling: "Fresh, easygoing, full of care.",
    guidance:
      "Mint green and warm cream let the ingredients take the lead. Leave plenty of space around simple ingredient illustrations and use natural light in photos.",
    searchTerms: ["fresh ingredients", "farmers market", "botanical illustration", "natural light"],
  },
];
