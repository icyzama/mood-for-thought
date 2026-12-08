/*
 * A quick, free "mood read" of the brief while the visitor types. It only
 * matches words, so it runs in the browser with no AI call. The real reading
 * happens on the server when they press Preview directions.
 */

export type MoodHit = {
  /** The label shown on the chip. */
  name: string;
  /** Two colors this mood adds to the live palette. */
  colors: [string, string];
};

type MoodRule = MoodHit & { words: string[] };

// Whole words only, so "fun" doesn't match "funeral". A trailing * marks a
// word start instead: "energ*" catches "energy" and "energetic".
const rules: MoodRule[] = [
  {
    name: "COZY",
    colors: ["#f08c5a", "#f6d7b0"],
    words: ["cozy", "cosy", "warm", "welcom*", "homey", "homely", "snug", "comfort*", "inviting"],
  },
  {
    name: "PLAYFUL",
    colors: ["#f45aa0", "#f7c945"],
    words: ["playful", "fun", "funny", "quirky", "silly", "cheeky", "whimsical", "joy"],
  },
  {
    name: "BOLD",
    colors: ["#171513", "#f45aa0"],
    words: ["bold", "loud", "confident", "punchy", "strong", "brave", "daring"],
  },
  {
    name: "CALM",
    colors: ["#a9c6c0", "#f5f3ed"],
    words: ["calm", "quiet", "peace*", "serene", "soft", "gentle", "relax*", "slow"],
  },
  {
    name: "MINIMAL",
    colors: ["#e8e5dc", "#292827"],
    words: ["minimal", "modern", "clean", "simple", "sleek", "tidy"],
  },
  {
    name: "LUXE",
    colors: ["#1f2a44", "#c9a45c"],
    words: ["luxury", "luxe", "premium", "elegant", "refined", "upscale", "classy"],
  },
  {
    name: "NATURAL",
    colors: ["#6b8f4e", "#d9c9a3"],
    words: ["natural", "organic", "eco", "earth", "green", "plant", "handmade", "craft*"],
  },
  {
    name: "RETRO",
    colors: ["#d9643a", "#2f6f73"],
    words: [
      "retro",
      "vintage",
      "nostalg*",
      "classic",
      "old-school",
      "throwback",
      "70s",
      "80s",
      "90s",
    ],
  },
  {
    name: "ELECTRIC",
    colors: ["#3863db", "#c6f04d"],
    words: ["electric", "neon", "energ*", "vibrant", "buzz", "hype", "night"],
  },
  {
    name: "EDGY",
    colors: ["#292827", "#e2382b"],
    words: ["edgy", "danger*", "dark", "rebel*", "punk", "gritty", "raw", "spicy", "fiery"],
  },
  {
    name: "FRESH",
    colors: ["#51c59d", "#fff4a3"],
    words: ["fresh", "bright", "sunny", "light", "airy", "young", "zesty"],
  },
  {
    name: "FUTURISTIC",
    colors: ["#5b3cc4", "#9fe8ff"],
    words: ["futur*", "tech", "digital", "innovat*", "smart"],
  },
  {
    name: "FRIENDLY",
    colors: ["#f7c945", "#51c59d"],
    words: ["friendly", "community", "local", "neighbo*", "approachable", "kind", "diy"],
  },
];

const MAX_MOODS = 4;

/** The moods the brief hints at, in the order they first appear. */
export function readMoods(brief: string): MoodHit[] {
  const text = brief.toLowerCase();
  const found: { hit: MoodHit; at: number }[] = [];
  for (const { words, ...hit } of rules) {
    let first = -1;
    for (const word of words) {
      const stem = word.endsWith("*") ? word.slice(0, -1) : word;
      const end = word.endsWith("*") ? "" : "(?![a-z])";
      const match = new RegExp(`(^|[^a-z])${stem}${end}`).exec(text);
      if (match && (first === -1 || match.index < first)) first = match.index;
    }
    if (first !== -1) found.push({ hit, at: first });
  }
  return found
    .sort((a, b) => a.at - b.at)
    .slice(0, MAX_MOODS)
    .map(({ hit }) => hit);
}

/** Up to five swatches: two from the first mood, then one from each after it. */
export function moodPalette(moods: MoodHit[]): string[] {
  const colors = moods.flatMap((mood, index) => (index === 0 ? mood.colors : [mood.colors[0]]));
  return [...new Set(colors)].slice(0, 5);
}
