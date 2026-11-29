import { AiError, type AiErrorCode } from "@/lib/ai/openai";
import { structureBrief } from "@/lib/ai/structure-brief";
import { briefRequestSchema } from "@/features/briefs/brief-schema";

// What the visitor sees for each failure. None of them reveal server details.
const failures: Record<AiErrorCode, { status: number; message: string }> = {
  not_configured: {
    status: 503,
    message: "AI isn’t set up on this server yet. You can still preview the sample directions.",
  },
  unavailable: {
    status: 503,
    message: "We couldn’t reach the AI just now. Please try again in a moment.",
  },
  invalid_output: {
    status: 502,
    message: "The AI got muddled reading your brief. Please try again.",
  },
};

/** POST /api/briefs/structure: turns a rough brief into a structured one. */
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = briefRequestSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid brief." },
      { status: 400 },
    );
  }

  try {
    const brief = await structureBrief(parsed.data);
    return Response.json({ brief });
  } catch (error) {
    if (error instanceof AiError) {
      const { status, message } = failures[error.code];
      return Response.json({ error: message, code: error.code }, { status });
    }
    console.error("Unexpected error structuring a brief:", error);
    return Response.json({ error: failures.unavailable.message }, { status: 500 });
  }
}
