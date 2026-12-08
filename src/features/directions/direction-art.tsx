import { Fragment } from "react";
import type { Theme } from "./direction-schema";

// The decorative headline block: a colored board with a square and a pill shape.
// Colors come from the --board, --block and --pill variables set by the theme.
const base =
  "relative flex items-start rounded-[3px] bg-(--board) before:absolute before:bg-(--block) after:absolute after:rounded-full after:bg-(--pill)";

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
};

export function DirectionArt({ lines, theme, size = "card" }: Props) {
  return (
    <div aria-hidden="true" className={`${base} ${sizes[size]}`}>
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
