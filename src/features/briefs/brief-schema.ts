import { z } from "zod";

// Shared by the browser, the API route and OpenAI Structured Outputs,
// so every side agrees on exactly what a brief looks like.

/**
 * A string with length limits checked by zod only. OpenAI Structured Outputs
 * rejects minLength/maxLength, so the limits are a refinement, which is left out
 * of the JSON schema sent to the model but still checked on the server.
 */
function text(min: number, max: number) {
  return z
    .string()
    .refine(
      (value) => value.length >= min && value.length <= max,
      `Must be ${min}–${max} characters.`,
    );
}

export const projectTypes = ["Branding", "Packaging"] as const;
export type ProjectType = (typeof projectTypes)[number];

export const BRIEF_MAX_LENGTH = 4000;

/** What the visitor types on /create. */
export const briefDraftSchema = z.object({
  brief: z.string().max(BRIEF_MAX_LENGTH),
  types: z.array(z.enum(projectTypes)),
});
export type BriefDraft = z.infer<typeof briefDraftSchema>;

export const emptyBrief: BriefDraft = { brief: "", types: ["Branding"] };

/** The body the brief API accepts: the same draft, but the idea can't be blank. */
export const briefRequestSchema = briefDraftSchema.extend({
  brief: z.string().trim().min(1, "Describe your idea first.").max(BRIEF_MAX_LENGTH),
});

/**
 * The AI's tidy version of a messy brief. Every field is required (Structured
 * Outputs needs that); lists may be empty when the brief says nothing about them.
 */
export const structuredBriefSchema = z.object({
  projectName: text(1, 80).describe("A short working title for the project."),
  summary: text(1, 400).describe("One or two plain sentences: what is being made and for whom."),
  projectTypes: z.array(z.enum(projectTypes)).min(1),
  audience: text(0, 200).describe("Who it is for. Empty string if the brief doesn't say."),
  feelings: z
    .array(text(1, 40))
    .min(2)
    .max(5)
    .describe("Short mood words the work should evoke, e.g. 'warm', 'handmade'."),
  mustHave: z.array(text(1, 120)).max(5).describe("Things the brief asks for."),
  avoid: z.array(text(1, 120)).max(5).describe("Things the brief rules out."),
  openQuestions: z
    .array(text(1, 160))
    .max(3)
    .describe("Important things the brief leaves unclear."),
});
export type StructuredBrief = z.infer<typeof structuredBriefSchema>;
