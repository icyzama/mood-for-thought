import { aiErrorResponse, invalidRequestResponse } from "@/lib/ai/error-response";
import { refineDirection } from "@/lib/ai/refine-direction";
import { refineRequestSchema } from "@/features/directions/direction-schema";

/**
 * POST /api/directions/refine: returns a new version of a direction that applies
 * the feedback, blending in a second direction when `mixWith` is sent.
 */
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = refineRequestSchema.safeParse(body);
  if (!parsed.success) {
    // Only a problem with the feedback is worth explaining; anything else means a broken request.
    const onlyFeedback = parsed.error.issues.every((issue) => issue.path[0] === "feedback");
    return invalidRequestResponse(
      onlyFeedback ? parsed.error.issues[0].message : "Invalid request.",
    );
  }

  const { brief, direction, feedback, mixWith } = parsed.data;
  try {
    return Response.json({ direction: await refineDirection(brief, direction, feedback, mixWith) });
  } catch (error) {
    return aiErrorResponse(error, "refining a direction", {
      not_configured: "AI isn’t set up on this server yet, so refining is switched off.",
      invalid_output: "The AI got muddled refining this direction. Please try again.",
    });
  }
}
