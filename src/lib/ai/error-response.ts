import "server-only";
import { AiError, type AiErrorCode } from "./openai";

// What the visitor sees for each failure. None of them reveal server details.
const defaultMessages: Record<AiErrorCode, { status: number; message: string }> = {
  not_configured: {
    status: 503,
    message: "AI isn’t set up on this server yet. You can still look at the sample directions.",
  },
  unavailable: {
    status: 503,
    message: "We couldn’t reach the AI just now. Please try again in a moment.",
  },
  invalid_output: {
    status: 502,
    message: "The AI got muddled. Please try again.",
  },
};

/** Turns an error from an AI call into a JSON response a route can return. */
export function aiErrorResponse(
  error: unknown,
  context: string,
  messages: Partial<Record<AiErrorCode, string>> = {},
) {
  if (error instanceof AiError) {
    const { status, message } = defaultMessages[error.code];
    return Response.json({ error: messages[error.code] ?? message, code: error.code }, { status });
  }
  console.error(`Unexpected error ${context}:`, error);
  return Response.json({ error: defaultMessages.unavailable.message }, { status: 500 });
}

/** A 400 response for a request body that failed validation. */
export function invalidRequestResponse(message = "Invalid request.") {
  return Response.json({ error: message }, { status: 400 });
}
