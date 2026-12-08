import { z } from "zod";

/**
 * A string with length limits checked by zod only. OpenAI Structured Outputs
 * rejects minLength/maxLength, so the limits are a refinement, which is left out
 * of the JSON schema sent to the model but still checked on the server.
 */
export function text(min: number, max: number) {
  return z
    .string()
    .refine(
      (value) => value.length >= min && value.length <= max,
      `Must be ${min}–${max} characters.`,
    );
}
