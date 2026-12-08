import Link from "next/link";
import { artStyle } from "./art-colors";
import { DirectionArt } from "./direction-art";
import type { Direction } from "./direction-schema";
import { sticker, themes } from "./styles";

type Props = {
  direction: Direction;
  /** Position in the list, used to stagger the cards' entrance. */
  index?: number;
};

export function DirectionCard({ direction, index = 0 }: Props) {
  return (
    <article
      style={{ ...artStyle(direction.palette), animationDelay: `${index * 110}ms` }}
      className={`relative flex min-w-0 flex-col rounded-[7px] border-[1.5px] border-ink bg-white p-[11px] md:p-3 motion-safe:animate-card-in motion-safe:transition-[translate,box-shadow] motion-safe:duration-200 motion-safe:hover:-translate-y-[5px] motion-safe:hover:shadow-[5px_5px_0_var(--color-ink)] ${themes[direction.theme]}`}
    >
      <DirectionArt
        lines={direction.headline}
        theme={direction.theme}
        palette={direction.palette}
      />
      <div className="flex flex-1 flex-col items-start px-[10px] pt-[15px] pb-[2px] md:pt-[17px]">
        <span
          className={`${sticker} min-w-[150px] rotate-2 bg-(--board) text-label text-(--art-ink)! uppercase`}
        >
          {direction.mood}
        </span>
        <h2 className="mt-2 text-[25px] leading-[1.2] font-bold">{direction.title}</h2>
        <p className="mt-[10px] mb-[18px] text-[13px] leading-[1.4] md:mt-[7px] md:mb-2">
          {direction.description}
        </p>
        <div aria-hidden="true" className="mb-4 flex w-full gap-[6px] md:mt-2">
          {direction.palette.map((swatch) => (
            <i
              key={swatch.hex + swatch.role}
              style={{ backgroundColor: swatch.hex }}
              className="h-5 flex-1 rounded-[3px] border-[1.5px] border-ink"
            />
          ))}
        </div>
        <p className="sr-only">
          Palette: {direction.palette.map((swatch) => swatch.name).join(", ")}.
        </p>
        {/* The ::after layer stretches the link over the whole card, so the card is clickable. */}
        <Link
          href={`/create/directions/${direction.id}`}
          aria-label={`Explore ${direction.title}`}
          className="mt-auto block min-h-11 w-full content-center rounded-[3px] bg-ink px-[18px] text-left font-label text-label leading-[normal] font-bold text-white uppercase after:absolute after:inset-0 after:rounded-[6px] hover:underline hover:underline-offset-3 md:min-h-[26px] md:w-auto md:rounded-none md:bg-transparent md:px-0 md:text-ink"
        >
          Explore <span className="max-md:hidden">this </span>direction{" "}
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
