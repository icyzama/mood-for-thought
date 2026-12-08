import type { Theme } from "./direction-schema";

// Class lists shared by the direction views.

export const sticker =
  "inline-block rounded-[3px] border-[1.5px] border-ink px-[10px] py-[6px] font-label leading-[1.2] font-bold text-ink motion-safe:hover:animate-wiggle";

/**
 * Each direction theme sets three colors for its card art:
 * the board background, the square block and the rounded pill.
 */
export const themes: Record<Theme, string> = {
  yellow: "[--board:var(--color-yellow)] [--block:var(--color-clay)] [--pill:var(--color-cream)]",
  pink: "[--board:var(--color-pink)] [--block:var(--color-blue)] [--pill:var(--color-yellow)]",
  green: "[--board:var(--color-green)] [--block:var(--color-cream)] [--pill:var(--color-yellow)]",
};
