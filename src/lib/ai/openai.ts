import "server-only";
import OpenAI, { APIError } from "openai";
import { zodTextFormat } from "openai/helpers/zod";
import type { z } from "zod";

/** Why an AI call failed, so routes can answer with the right status and message. */
export type AiErrorCode = "not_configured" | "unavailable" | "invalid_output";

export class AiError extends Error {
  constructor(
    readonly code: AiErrorCode,
    message: string,
  ) {
    super(message);
    this.name = "AiError";
  }
}

/** Model IDs come from the environment so they can change without a code change. */
export const models = {
  brief: () => process.env.OPENAI_BRIEF_MODEL || "gpt-6-luna",
  directions: () => process.env.OPENAI_DIRECTIONS_MODEL || "gpt-6.2-sol",
};

let client: OpenAI | undefined;

function getClient() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new AiError("not_configured", "OPENAI_API_KEY is not set.");
  // maxRetries covers network errors and rate limits; invalid output is retried below.
  client ??= new OpenAI({ apiKey, maxRetries: 1, timeout: 60_000 });
  return client;
}

type Request<Schema extends z.ZodType> = {
  model: string;
  /** Sent to OpenAI as the Structured Outputs format, then checked again here. */
  schema: Schema;
  schemaName: string;
  instructions: string;
  input: string;
  /** Milliseconds to wait for one answer. Larger outputs need longer. Default: 60 seconds. */
  timeout?: number;
};

/**
 * Asks the model for JSON matching `schema`. The answer is always validated on
 * the server; an invalid answer gets one retry, then an "invalid_output" error.
 */
export async function generateStructured<Schema extends z.ZodType>({
  model,
  schema,
  schemaName,
  instructions,
  input,
  timeout,
}: Request<Schema>): Promise<z.infer<Schema>> {
  const openai = getClient();

  for (let attempt = 1; attempt <= 2; attempt++) {
    let output: unknown;
    try {
      const response = await openai.responses.parse(
        {
          model,
          instructions,
          input,
          text: { format: zodTextFormat(schema, schemaName) },
        },
        timeout ? { timeout } : undefined,
      );
      output = response.output_parsed;
    } catch (error) {
      if (error instanceof APIError) {
        console.error(`OpenAI request failed (${error.status ?? "network"}):`, error.message);
        throw new AiError("unavailable", "The AI service could not be reached.");
      }
      // Anything else is the SDK failing to parse the answer: treat it as invalid output.
      console.warn(`Unparseable AI output (attempt ${attempt}):`, error);
      continue;
    }

    const result = schema.safeParse(output);
    if (result.success) return result.data;
    console.warn(`Invalid AI output (attempt ${attempt}):`, result.error.issues);
  }

  throw new AiError("invalid_output", "The AI answer did not match the expected format.");
}
