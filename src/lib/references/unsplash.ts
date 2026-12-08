import "server-only";
import { z } from "zod";
import type { Reference, ReferenceResults } from "@/features/references/reference-schema";

/** Why a search failed, so routes can answer with the right status and message. */
export class ReferenceSourceError extends Error {
  constructor(
    readonly code: "not_configured" | "unavailable",
    message: string,
  ) {
    super(message);
    this.name = "ReferenceSourceError";
  }
}

const PER_PAGE = 12;

// Unsplash asks every link back to it to say which app sent the visitor.
const UTM = "utm_source=mood_for_thought&utm_medium=referral";
const withUtm = (url: string) => `${url}${url.includes("?") ? "&" : "?"}${UTM}`;

// Only the fields we use. Anything unexpected fails here, not in the page.
const photoSchema = z.object({
  id: z.string(),
  width: z.number(),
  height: z.number(),
  color: z.string().nullish(),
  description: z.string().nullish(),
  alt_description: z.string().nullish(),
  urls: z.object({ small: z.url(), regular: z.url() }),
  links: z.object({ html: z.url() }),
  user: z.object({ name: z.string(), links: z.object({ html: z.url() }) }),
});
const searchSchema = z.object({ total_pages: z.number(), results: z.array(photoSchema) });

function config() {
  const key = process.env.UNSPLASH_ACCESS_KEY;
  if (!key) throw new ReferenceSourceError("not_configured", "UNSPLASH_ACCESS_KEY is not set.");
  // The base URL can be pointed at a fake server for testing.
  return { key, base: process.env.UNSPLASH_API_URL || "https://api.unsplash.com" };
}

async function call(path: string) {
  const { key, base } = config();
  let response: Response;
  try {
    response = await fetch(`${base}${path}`, {
      headers: { Authorization: `Client-ID ${key}`, "Accept-Version": "v1" },
      signal: AbortSignal.timeout(10_000),
    });
  } catch (error) {
    throw new ReferenceSourceError("unavailable", `Unsplash request failed: ${String(error)}`);
  }
  if (!response.ok) {
    throw new ReferenceSourceError("unavailable", `Unsplash answered ${response.status}.`);
  }
  return response.json().catch(() => null);
}

/** Searches Unsplash photos and returns them with Unsplash's own credit and license details. */
export async function searchUnsplash(query: string, page: number): Promise<ReferenceResults> {
  const params = new URLSearchParams({
    query,
    page: String(page),
    per_page: String(PER_PAGE),
    content_filter: "high",
  });
  const parsed = searchSchema.safeParse(await call(`/search/photos?${params}`));
  if (!parsed.success) throw new ReferenceSourceError("unavailable", "Unexpected Unsplash answer.");

  const results = parsed.data.results.map((photo): Reference => ({
    id: `unsplash:${photo.id}`,
    source: "unsplash",
    description: (photo.alt_description || photo.description || "Untitled photo").slice(0, 300),
    thumbUrl: photo.urls.small,
    imageUrl: photo.urls.regular,
    width: photo.width,
    height: photo.height,
    color: /^#[0-9a-f]{6}$/i.test(photo.color ?? "") ? photo.color! : "#dddddd",
    creatorName: photo.user.name.slice(0, 120),
    creatorUrl: withUtm(photo.user.links.html),
    pageUrl: withUtm(photo.links.html),
    license: "Unsplash License",
    licenseUrl: withUtm("https://unsplash.com/license"),
  }));
  return { results, hasMore: page < parsed.data.total_pages };
}

/**
 * Tells Unsplash a photo was used (added to a board). Their API guidelines ask
 * apps to do this. Failures are logged, never shown: the visitor's board is fine either way.
 */
export async function trackUnsplashUse(photoId: string) {
  try {
    await call(`/photos/${encodeURIComponent(photoId)}/download`);
  } catch (error) {
    console.error("Couldn't report an Unsplash download:", error);
  }
}
