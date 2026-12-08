import { DoodleSquiggle } from "@/components/brand/doodles";
import { SiteFooter } from "@/components/ui/site-footer";
import { SiteHeader } from "@/components/ui/site-header";
import { NewBriefButton } from "@/features/briefs/new-brief-button";
import { artStyle } from "./art-colors";
import { DirectionArt } from "./direction-art";
import type { ReactNode } from "react";
import { DirectionNotes } from "./direction-notes";
import { splitTitle, type Direction } from "./direction-schema";
import { sticker, themes } from "./styles";

type Props = {
  direction: Direction;
  position: number;
  total: number;
  /** Sample directions are labelled as samples; generated ones as the visitor's own. */
  isSample?: boolean;
  /** The refine panel for generated directions. */
  refine?: ReactNode;
};

const panel = "relative min-w-0 rounded-[7px] border-[1.5px] border-ink bg-white";
const panelLabel = `${sticker} absolute -top-4 min-w-[141px] text-label`;

export function DirectionDetail({ direction, position, total, isSample = true, refine }: Props) {
  const titleLines = splitTitle(direction.title);
  return (
    <div className="min-h-screen bg-ruled">
      <SiteHeader
        action={<NewBriefButton />}
        link={{ href: "/create/directions", label: "ALL DIRECTIONS" }}
      />
      <main
        style={artStyle(direction.palette)}
        className={`mx-auto max-w-[1440px] px-5 pt-7 pb-[18px] md:px-[5.2%] md:pt-[39px] md:pb-[60px] ${themes[direction.theme]}`}
      >
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-5">
          <span
            className={`${sticker} col-start-1 w-fit max-w-full rotate-2 self-center justify-self-start bg-green text-left text-label md:col-span-full md:w-auto md:min-w-[168px] md:self-auto`}
          >
            {isSample ? "SAMPLE" : "YOUR"} <span className="max-md:hidden">DIRECTION </span>
            {String(position).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <h1 className="col-span-full mt-[13px] text-[clamp(35px,11vw,43px)] leading-[1.26] font-extrabold tracking-[-0.035em] uppercase md:mt-4 md:text-[clamp(42px,4.45vw,64px)] md:leading-[1.2]">
            <span className="max-md:hidden">{direction.title}</span>
            <DoodleSquiggle className="mt-1 block h-[16px] w-[min(100%,422px)] text-(--board) max-md:hidden" />
            <span className="md:hidden">
              {titleLines[0]}{" "}
              <span className="block w-full bg-(--board) px-[2px] text-(--art-ink)">
                {titleLines[1]}
              </span>
            </span>
          </h1>
          <p className="col-span-full mt-3 text-[14px] leading-[1.3] md:col-span-1 md:mt-[14px] md:self-start md:text-[17px] md:leading-[1.4]">
            <span className="max-md:hidden">{direction.subtitle}</span>
            <span className="md:hidden">{direction.mobileSubtitle}</span>
          </p>
          <button
            type="button"
            disabled
            aria-label="Save project, coming soon"
            className="col-start-2 row-start-1 min-h-[31px] min-w-[103px] justify-self-end rounded-[3px] border-[1.5px] border-ink bg-yellow px-[10px] text-left font-label text-label leading-[normal] font-bold text-ink md:col-start-auto md:row-start-auto md:mt-[7px] md:min-h-[42px] md:min-w-[212px] md:px-4"
          >
            SAVE <span className="max-md:hidden">PROJECT </span>
            <span>· SOON</span>
          </button>
        </div>

        <div className="mt-[33px] grid grid-cols-1 gap-7 md:mt-[30px] md:gap-[29px] min-[901px]:grid-cols-[minmax(0,2.07fr)_minmax(0,1fr)] min-[901px]:items-start">
          <section
            aria-labelledby="moodboard-heading"
            className={`${panel} grid grid-cols-1 gap-[14px] px-[15px] pt-[14px] pb-[15px] md:grid-cols-[minmax(0,360fr)_minmax(0,424fr)] md:grid-rows-[minmax(127px,auto)_minmax(134px,auto)_minmax(160px,auto)] md:gap-[15px] md:px-6 md:pt-[27px] md:pb-6`}
          >
            <h2
              id="moodboard-heading"
              className={`${panelLabel} left-[17px] rotate-2 bg-pink md:left-5`}
            >
              THE MOODBOARD
            </h2>
            <DirectionArt
              lines={direction.headline}
              theme={direction.theme}
              size="hero"
              palette={direction.palette}
            />
            <div className="flex flex-col justify-between gap-[18px] rounded-[3px] border-[1.5px] border-ink bg-cream p-[11px] md:px-5 md:py-[18px]">
              <h3 className="font-heading text-[17px] leading-[normal] font-bold uppercase max-md:hidden">
                {direction.paletteMood}
              </h3>
              <div aria-hidden="true" className="flex gap-[9px] md:gap-[10px]">
                {direction.palette.map(({ name, hex }, index) => (
                  <i
                    key={index}
                    style={{ backgroundColor: hex, animationDelay: `${300 + index * 90}ms` }}
                    title={`${name} ${hex.toUpperCase()}`}
                    className="h-[38px] w-[min(23%,51px)] rounded-[3px] border-[1.5px] border-ink motion-safe:animate-pop md:h-[30px] md:w-[min(23%,60px)]"
                  />
                ))}
              </div>
              <p className="sr-only">
                Color palette:{" "}
                {direction.palette
                  .map(({ name, hex }) => `${name} ${hex.toUpperCase()}`)
                  .join(", ")}
                .
              </p>
            </div>
            <div className="hidden items-center gap-6 rounded-[3px] border-[1.5px] border-ink bg-cream px-5 py-4 md:flex">
              <span
                aria-hidden="true"
                className="font-heading text-[clamp(40px,5vw,72px)] leading-none font-extrabold"
              >
                Aa
              </span>
              <div>
                <h3 className="text-[18px] leading-[1.25] font-bold">{direction.typeTitle}</h3>
                <p className="mt-1 text-[13px] text-muted">{direction.typeDescription}</p>
              </div>
            </div>
            <div className="col-span-full min-h-[79px] rounded-[3px] bg-ink px-[13px] py-[11px] text-white md:min-h-0 md:px-[23px] md:py-5">
              <h3 className="font-label text-label leading-[normal] font-bold text-yellow">
                THE FEELING
              </h3>
              <p className="mt-2 font-heading text-[18px] leading-[1.2] font-bold md:mt-3 md:text-[24px]">
                <span className="max-md:hidden">{direction.feeling}</span>
                <span className="md:hidden">{direction.shortFeeling}</span>
              </p>
            </div>
          </section>
          <DirectionNotes
            key={direction.id}
            // Generated ids repeat for every new brief, so the title keeps old notes from showing up.
            directionId={isSample ? direction.id : `${direction.id}:${direction.title}`}
            guidance={direction.guidance}
            refine={refine}
            moodboardHref={isSample ? undefined : `/create/directions/${direction.id}/moodboard`}
            panelClassName={panel}
            labelClassName={`${panelLabel} left-5 min-w-[150px] -rotate-2 bg-yellow max-md:hidden`}
          />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
