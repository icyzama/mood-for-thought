import { z } from "zod";
import { structuredBriefSchema } from "@/features/briefs/brief-schema";
import { text } from "@/lib/schema-text";

// Like the brief schema, this is shared by OpenAI Structured Outputs, the API
// route and the browser, so a direction always has the same shape everywhere.

/** The card art colors from the design. Each direction uses one. */
export const directionThemes = ["yellow", "pink", "green"] as const;
export type Theme = (typeof directionThemes)[number];

/**
 * Font pairings a direction can suggest; the fonts themselves live in
 * type-pairings.ts. The AI sees each id with the feel it suits.
 */
export const typePairingIds = [
  "warm-serif",
  "bold-sans",
  "modern-tech",
  "elegant-editorial",
  "poster-condensed",
  "retro-fun",
] as const;
export type TypePairing = (typeof typePairingIds)[number];

export const paletteRoles = ["primary", "secondary", "accent", "background", "text"] as const;

const hexColor = z
  .string()
  .refine((value) => /^#[0-9a-f]{6}$/i.test(value), "Must be a hex color like #f7c945.");

/** What the AI writes for one direction. The server adds the id afterwards. */
export const generatedDirectionSchema = z.object({
  title: text(1, 32).describe("A memorable name of two to four words, e.g. 'Sunday Morning'."),
  theme: z
    .enum(directionThemes)
    .describe(
      "Card color that suits the mood: yellow (warm), pink (bold), green (fresh). Use each once.",
    ),
  mood: text(1, 32).describe("Two mood words joined by ' / ', e.g. 'Warm / Nostalgic'."),
  headline: z
    .array(text(1, 10))
    .min(2)
    .max(3)
    .describe(
      "A poster slogan of two or three lines, one short word per line, e.g. GOOD, MORNING.",
    ),
  description: text(1, 140).describe("One sentence that sums up the direction."),
  subtitle: text(1, 100).describe("One sentence: what the brand feels like in this direction."),
  mobileSubtitle: text(1, 70).describe("A shorter version of the subtitle for phones."),
  paletteMood: text(1, 40).describe("Three words joined by ' / ', e.g. 'Sunlit / Fresh / Human'."),
  palette: z
    .array(
      z.object({
        name: text(1, 30).describe("A plain color name, e.g. 'Golden yellow'."),
        hex: hexColor.describe("Six-digit hex color, e.g. #f7c945."),
        role: z.enum(paletteRoles),
      }),
    )
    .min(4)
    .max(4)
    .describe("Four colors that work together, including one light and one dark enough for text."),
  typePairing: z
    .enum(typePairingIds)
    .describe(
      "Real fonts that suit the mood: warm-serif (warm, nostalgic), bold-sans (bold, loud), modern-tech (modern, precise), elegant-editorial (elegant, premium), poster-condensed (punchy, poster-like), retro-fun (retro, playful).",
    ),
  typeTitle: text(1, 40).describe("The type style in a few words, e.g. 'Friendly, chunky type'."),
  typeDescription: text(1, 90).describe("One sentence describing the letterforms."),
  feeling: text(1, 160).describe("One or two evocative sentences about how the brand feels."),
  shortFeeling: text(1, 50).describe("A shorter version of the feeling for phones."),
  guidance: text(1, 320).describe("Two sentences: why this direction works and how to apply it."),
  searchTerms: z
    .array(text(1, 40))
    .min(3)
    .max(6)
    .describe("Keywords for finding matching photos, fonts and illustrations later."),
});

export type GeneratedDirection = z.infer<typeof generatedDirectionSchema>;

export const directionSchema = generatedDirectionSchema.extend({
  id: z.string().min(1),
  // Directions saved before font pairings existed don't have one.
  typePairing: z.enum(typePairingIds).optional(),
});
export type Direction = z.infer<typeof directionSchema>;

/** The AI answers with exactly three directions. */
export const generatedDirectionsSchema = z.object({
  directions: z.array(generatedDirectionSchema).min(3).max(3),
});

/** The body the directions API accepts. */
export const directionsRequestSchema = z.object({ brief: structuredBriefSchema });

export const REFINE_FEEDBACK_MAX_LENGTH = 500;

/** The body the refine API accepts: the brief, the version to change, and what to change. */
export const refineRequestSchema = z.object({
  brief: structuredBriefSchema,
  direction: directionSchema,
  feedback: z
    .string({ error: "Describe what you’d like to change first." })
    .trim()
    .min(1, "Describe what you’d like to change first.")
    .max(
      REFINE_FEEDBACK_MAX_LENGTH,
      `Keep your request under ${REFINE_FEEDBACK_MAX_LENGTH} characters.`,
    ),
  /** Another direction to blend in: the AI keeps the base and borrows from this one. */
  mixWith: directionSchema.optional(),
});

/** One refined version: the new direction and the feedback that produced it. */
export const revisionSchema = z.object({
  direction: directionSchema,
  feedback: z.string(),
});
export type Revision = z.infer<typeof revisionSchema>;

/** How many refinements of one direction are kept. Older ones are dropped, never the original. */
export const MAX_REVISIONS = 8;

/** Generated directions get fixed ids, so their detail pages can be built ahead of time. */
export const generatedDirectionIds = ["your-1", "your-2", "your-3"] as const;

/** Splits a title into two balanced lines, e.g. "The Good Garden" → ["The Good", "Garden"]. */
export function splitTitle(title: string): [string, string] {
  const words = title.trim().split(/\s+/);
  if (words.length < 2) return ["", title.trim()];
  let best: [string, string] = [words[0], words.slice(1).join(" ")];
  for (let i = 1; i < words.length; i++) {
    const option: [string, string] = [words.slice(0, i).join(" "), words.slice(i).join(" ")];
    const longest = (pair: [string, string]) => Math.max(pair[0].length, pair[1].length);
    if (longest(option) < longest(best)) best = option;
  }
  return best;
}
