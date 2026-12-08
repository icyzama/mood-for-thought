import { z } from "zod";

/**
 * A real image found on an asset site, with the credit and license details
 * the site supplied. Shared by the server (which builds it) and the browser
 * (which shows and stores it). The AI never produces these.
 */
export const referenceSchema = z.object({
  /** "unsplash:<photo id>", so other sources can be added later without clashes. */
  id: z.string().max(80),
  source: z.literal("unsplash"),
  description: z.string().max(300),
  /** Small image for grids (about 400px wide). */
  thumbUrl: z.url(),
  /** Larger image for big board tiles (about 1080px wide). */
  imageUrl: z.url(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  /** The photo's average color, shown while the image loads. */
  color: z.string().regex(/^#[0-9a-f]{6}$/i),
  creatorName: z.string().max(120),
  creatorUrl: z.url(),
  /** The photo's own page on the source site. */
  pageUrl: z.url(),
  license: z.string().max(60),
  licenseUrl: z.url(),
});
export type Reference = z.infer<typeof referenceSchema>;

export const REFERENCE_QUERY_MAX_LENGTH = 80;

export const referenceSearchSchema = z.object({
  query: z
    .string({ error: "Type something to search for." })
    .trim()
    .min(1, "Type something to search for.")
    .max(REFERENCE_QUERY_MAX_LENGTH, "Keep your search short."),
  page: z.coerce.number().int().min(1).max(50).default(1),
});

export const referenceResultsSchema = z.object({
  results: z.array(referenceSchema),
  /** True when another page of results can be loaded. */
  hasMore: z.boolean(),
});
export type ReferenceResults = z.infer<typeof referenceResultsSchema>;

/** The body of the "this photo was used" request, which Unsplash asks apps to send. */
export const trackUseSchema = z.object({ id: z.string().regex(/^unsplash:[A-Za-z0-9_-]{1,64}$/) });
