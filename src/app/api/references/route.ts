import { referenceSearchSchema } from "@/features/references/reference-schema";
import { ReferenceSourceError, searchUnsplash } from "@/lib/references/unsplash";

/** GET /api/references?query=…&page=…: real photos from Unsplash for a search. */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const parsed = referenceSearchSchema.safeParse({
    query: params.get("query") ?? undefined,
    page: params.get("page") ?? undefined,
  });
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0].message }, { status: 400 });
  }

  try {
    return Response.json(await searchUnsplash(parsed.data.query, parsed.data.page));
  } catch (error) {
    if (error instanceof ReferenceSourceError && error.code === "not_configured") {
      return Response.json(
        { error: "Image search isn’t set up on this server yet.", code: error.code },
        { status: 503 },
      );
    }
    console.error("Reference search failed:", error);
    return Response.json(
      { error: "We couldn’t reach Unsplash just now. Please try again in a moment." },
      { status: 503 },
    );
  }
}
