"use client";

import { Fragment, useRef } from "react";
import type { SampleDirection } from "./sample-directions";
import { sticker, themes } from "./styles";

export function DirectionCard({ direction }: { direction: SampleDirection }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = `${direction.id}-title`;
  const headlineSize =
    direction.theme === "yellow"
      ? "text-[clamp(32px,10.3vw,40px)] md:text-[clamp(29px,3vw,43px)]"
      : "text-[clamp(27px,8.5vw,34px)] md:text-[clamp(26px,2.6vw,37px)]";

  return (
    <article
      className={`relative flex min-w-0 flex-col rounded-[7px] border-[1.5px] border-ink bg-white p-[11px] md:p-3 ${themes[direction.theme]}`}
    >
      <div
        aria-hidden="true"
        className="relative flex min-h-[196px] items-start rounded-[3px] bg-(--board) px-[17px] pt-[69px] pb-[10px] before:absolute before:top-[14px] before:left-[15px] before:h-[42px] before:w-[19%] before:max-w-[61px] before:bg-(--block) after:absolute after:top-[14px] after:right-[5.5%] after:h-[48px] after:w-[19%] after:max-w-[61px] after:rounded-full after:bg-(--pill) md:min-h-[206px] md:px-[7%] md:pt-[66px] md:pb-[9px] md:before:top-4 md:before:left-4 md:before:h-[43px] md:before:w-[20%] md:before:max-w-[75px] md:after:top-4 md:after:h-[59px] md:after:w-[24%] md:after:max-w-[86px]"
      >
        <p
          className={`z-[1] font-heading leading-[1.16] font-extrabold [font-optical-sizing:none] ${headlineSize}`}
        >
          {direction.headline.map((line, index) => (
            <Fragment key={line}>
              {index > 0 && <br />}
              {line}
            </Fragment>
          ))}
        </p>
      </div>
      <div className="flex flex-1 flex-col items-start px-[10px] pt-[15px] pb-[2px] md:pt-[17px]">
        <span className={`${sticker} min-w-[150px] rotate-2 bg-(--board) text-[10px] uppercase`}>
          {direction.mood}
        </span>
        <h2 className="mt-2 text-[25px] leading-[1.2] font-bold">{direction.title}</h2>
        <p className="mt-[10px] mb-[18px] text-[13px] leading-[1.4] md:mt-[7px] md:mb-2">
          {direction.description}
        </p>
        <button
          type="button"
          aria-haspopup="dialog"
          aria-label={`Explore ${direction.title}`}
          onClick={() => dialog.current?.showModal()}
          className="mt-auto min-h-11 w-full cursor-pointer rounded-[3px] border-[1.5px] border-ink bg-ink px-[18px] text-left font-label text-[11px] leading-[normal] font-bold text-white uppercase after:absolute after:inset-0 after:rounded-[6px] hover:underline hover:underline-offset-3 md:min-h-[26px] md:w-auto md:bg-transparent md:px-2 md:text-center md:text-[10px] md:text-ink"
        >
          Explore <span className="max-md:hidden">this </span>direction{" "}
          <span aria-hidden="true">↗</span>
        </button>
      </div>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="m-auto max-h-[calc(100%-40px)] w-[min(480px,calc(100%-40px))] overflow-auto rounded-[7px] border-[1.5px] border-ink bg-paper p-7 text-ink backdrop:bg-ink/65"
      >
        <span className={`${sticker} min-w-[150px] rotate-2 bg-(--board) text-[10px] uppercase`}>
          {direction.mood}
        </span>
        <h2 id={titleId} className="mt-4 text-[30px] font-extrabold">
          {direction.title}
        </h2>
        <p className="mt-3 mb-[22px] leading-[1.5]">{direction.guidance}</p>
        <form method="dialog">
          <button
            type="submit"
            className="min-h-11 cursor-pointer rounded-[3px] border-[1.5px] border-ink bg-ink px-5 font-label text-[12px] leading-[normal] font-bold text-white"
          >
            Back to directions
          </button>
        </form>
      </dialog>
    </article>
  );
}
