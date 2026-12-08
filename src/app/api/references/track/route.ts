import { trackUseSchema } from "@/features/references/reference-schema";
import { trackUnsplashUse } from "@/lib/references/unsplash";

/** POST /api/references/track: tells Unsplash one of its photos was added to a board. */
export async function POST(request: Request) {
  const parsed = trackUseSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Invalid request." }, { status: 400 });

  await trackUnsplashUse(parsed.data.id.slice("unsplash:".length));
  return new Response(null, { status: 204 });
}
