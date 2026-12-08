import { aiErrorResponse, invalidRequestResponse } from "@/lib/ai/error-response";
import { structureBrief } from "@/lib/ai/structure-brief";
import { briefRequestSchema } from "@/features/briefs/brief-schema";

/** POST /api/briefs/structure: turns a rough brief into a structured one. */
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = briefRequestSchema.safeParse(body);
  if (!parsed.success) {
    return invalidRequestResponse(parsed.error.issues[0]?.message ?? "Invalid brief.");
  }

  try {
    const brief = await structureBrief(parsed.data);
    return Response.json({ brief });
  } catch (error) {
    return aiErrorResponse(error, "structuring a brief", {
      not_configured:
        "AI isn’t set up on this server yet. You can still preview the sample directions.",
      invalid_output: "The AI got muddled reading your brief. Please try again.",
    });
  }
}
