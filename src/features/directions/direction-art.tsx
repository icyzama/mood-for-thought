import { Fragment } from "react";
import { artStyle } from "./art-colors";
import type { Direction, Theme } from "./direction-schema";

// The decorative headline block: a colored board with a square and a round shape.
// Colors come from the --board, --block and --pill variables: the direction's own
// palette when given, otherwise the theme. Cards arrange the shapes differently
// per theme so the three directions don't look like copies.
const base =
  "relative flex items-start overflow-hidden rounded-[3px] bg-(--board) text-(--art-ink,var(--color-ink)) before:absolute before:bg-(--block) after:absolute after:rounded-full after:bg-(--pill)";

/**
 * Card shape layouts, one per theme. Yellow keeps the original design; the
 * others override its positions, so their classes are marked important (!).
 */
const cardLayouts: Record<Theme, string> = {
  yellow: "",
  // A big circle peeking in from the bottom right, a small square up top.
  pink: "pt-5! md:pt-5! before:left-auto! before:right-[14px]! before:w-[38px]! before:h-[38px]! md:before:left-auto! md:before:right-4! md:before:w-[42px]! md:before:h-[42px]! after:top-auto! after:-right-8! after:-bottom-10! after:w-[150px]! after:max-w-none! after:h-[150px]! md:after:top-auto! md:after:w-[170px]! md:after:max-w-none! md:after:h-[170px]!",
  // A stripe along the bottom and a dot in the top right.
  green:
    "before:top-auto! before:bottom-4! before:left-0! before:w-full! before:max-w-none! before:h-[22px]! md:before:top-auto! md:before:left-0! md:before:w-full! md:before:max-w-none! md:before:h-[26px]! after:w-[44px]! after:h-[44px]! md:after:w-[52px]! md:after:h-[52px]!",
};

const sizes = {
  card: "min-h-[196px] px-[17px] pt-[69px] pb-[10px] before:top-[14px] before:left-[15px] before:h-[42px] before:w-[19%] before:max-w-[61px] after:top-[14px] after:right-[5.5%] after:h-[48px] after:w-[19%] after:max-w-[61px] md:min-h-[206px] md:px-[7%] md:pt-[66px] md:pb-[9px] md:before:top-4 md:before:left-4 md:before:h-[43px] md:before:w-[20%] md:before:max-w-[75px] md:after:top-4 md:after:h-[59px] md:after:w-[24%] md:after:max-w-[86px]",
  hero: "min-h-[196px] px-4 pt-[78px] pb-4 before:top-[14px] before:left-[13px] before:h-[43px] before:w-[20%] before:max-w-[62px] after:top-[14px] after:right-[4%] after:h-[50px] after:w-[min(20%,60px)] after:max-w-[61px] md:row-span-2 md:min-h-[276px] md:px-5 md:pt-[91px] md:pb-[18px] md:before:top-[18px] md:before:left-[19px] md:before:h-[59px] md:before:w-[23%] md:before:max-w-[80px] md:after:top-[19px] md:after:right-[7%] md:after:h-[65px] md:after:w-[min(20%,65px)] md:after:max-w-[86px]",
};

function headlineSize(size: keyof typeof sizes, theme: Theme) {
  if (size === "hero") {
    return "text-[clamp(30px,10.8vw,42px)] leading-[1.19] md:text-[clamp(31px,3.7vw,53px)]";
  }
  return theme === "yellow"
    ? "text-[clamp(32px,10.3vw,40px)] leading-[1.16] md:text-[clamp(29px,3vw,43px)]"
    : "text-[clamp(27px,8.5vw,34px)] leading-[1.16] md:text-[clamp(26px,2.6vw,37px)]";
}

type Props = {
  lines: readonly string[];
  theme: Theme;
  size?: keyof typeof sizes;
  /** The direction's own colors. Without it the theme colors are used. */
  palette?: Direction["palette"];
};

export function DirectionArt({ lines, theme, size = "card", palette }: Props) {
  return (
    <div
      aria-hidden="true"
      style={palette ? artStyle(palette) : undefined}
      className={`${base} ${sizes[size]} ${size === "card" ? cardLayouts[theme] : ""}`}
    >
      <p
        className={`z-[1] font-heading font-extrabold [overflow-wrap:anywhere] [font-optical-sizing:none] ${headlineSize(size, theme)}`}
      >
        {lines.map((line, index) => (
          <Fragment key={index}>
            {index > 0 && <br />}
            {line}
          </Fragment>
        ))}
      </p>
    </div>
  );
}
