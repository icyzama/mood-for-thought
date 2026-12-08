import { aiErrorResponse, invalidRequestResponse } from "@/lib/ai/error-response";
import { generateDirections } from "@/lib/ai/generate-directions";
import { directionsRequestSchema } from "@/features/directions/direction-schema";

/** POST /api/directions: turns a structured brief into three creative directions. */
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = directionsRequestSchema.safeParse(body);
  if (!parsed.success) return invalidRequestResponse("Invalid brief.");

  try {
    const directions = await generateDirections(parsed.data.brief);
    return Response.json({ directions });
  } catch (error) {
    return aiErrorResponse(error, "generating directions", {
      invalid_output: "The AI got muddled sketching your directions. Please try again.",
    });
  }
}
