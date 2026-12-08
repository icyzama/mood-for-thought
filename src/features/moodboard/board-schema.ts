import { z } from "zod";
import { referenceSchema } from "@/features/references/reference-schema";

export const MAX_BOARD_ITEMS = 12;
export const BOARD_NOTE_MAX_LENGTH = 140;

/** One reference pinned to a moodboard, with the designer's note and tile size. */
export const boardItemSchema = z.object({
  reference: referenceSchema,
  note: z.string().max(BOARD_NOTE_MAX_LENGTH).default(""),
  /** Large tiles take up two columns and two rows. */
  size: z.enum(["small", "large"]).default("small"),
});
export type BoardItem = z.infer<typeof boardItemSchema>;

export const boardSchema = z.array(boardItemSchema).max(MAX_BOARD_ITEMS);
