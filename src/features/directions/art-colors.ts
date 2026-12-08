import type { CSSProperties } from "react";
import type { Direction } from "./direction-schema";

type Swatch = Direction["palette"][number];

/** Relative luminance of a #rrggbb color, from 0 (black) to 1 (white). */
function luminance(hex: string) {
  const channel = (start: number) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}

const INK = "#171513";
const CREAM = "#fffdf6";

/** Ink or cream, whichever reads better on the given color. */
export function readableOn(hex: string) {
  const light = luminance(hex);
  // Contrast against ink vs. against cream; pick the larger.
  const onInk = (light + 0.05) / (luminance(INK) + 0.05);
  const onCream = (luminance(CREAM) + 0.05) / (light + 0.05);
  return onInk >= onCream ? INK : CREAM;
}

/**
 * Turns a direction's own palette into its card art colors, so every
 * direction looks like itself rather than a shared template. The board is
 * the primary color; the square and the round shape take the next colors
 * that differ from it. The headline is ink or cream, whichever reads better.
 */
export function artStyle(palette: readonly Swatch[]): CSSProperties {
  const byRole = (role: Swatch["role"]) => palette.find((swatch) => swatch.role === role)?.hex;
  const board = byRole("primary") ?? palette[0].hex;
  const others = [byRole("secondary"), byRole("accent"), byRole("background"), byRole("text")]
    .concat(palette.map((swatch) => swatch.hex))
    .filter((hex): hex is string => !!hex && hex.toLowerCase() !== board.toLowerCase());
  const [block = CREAM, pill = INK] = [...new Set(others)];
  return {
    "--board": board,
    "--block": block,
    "--pill": pill,
    "--art-ink": readableOn(board),
  } as CSSProperties;
}
