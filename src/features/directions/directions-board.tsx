"use client";

import { BriefSummary } from "@/features/briefs/brief-summary";
import { DirectionCard } from "./direction-card";
import { sampleDirections } from "./sample-directions";
import { sticker } from "./styles";
import { useGeneratedDirections } from "./use-generated-directions";

/**
 * The heading, brief summary and three direction cards. Shows the samples until
 * the visitor has a structured brief, then the directions made for it.
 */
/** What the mascot on the brief note says in each state. */
const mascot = {
  samples: { mood: "happy", line: "Try your own!" },
  loading: { mood: "thinking", line: "Sketching…" },
  ready: { mood: "wink", line: "Here you go!" },
  error: { mood: "hmm", line: "Hmm, one sec." },
} as const;

export function DirectionsBoard() {
  const view = useGeneratedDirections();
  const isSample = view.kind === "samples" || view.kind === "error";

  return (
    <>
      <div className="md:grid md:grid-cols-[minmax(0,1fr)_minmax(320px,440px)] md:items-center md:gap-12">
        <section aria-labelledby="directions-title" className="relative">
          <span
            className={`${sticker} min-w-[145px] rotate-3 bg-green text-left text-label md:min-w-[159px] md:text-center`}
          >
            {isSample ? "SAMPLE DIRECTIONS" : "YOUR DIRECTIONS"}
          </span>
          <h1
            id="directions-title"
            className="mt-4 text-[clamp(32px,11vw,43px)] leading-[1.3] font-extrabold tracking-[-0.035em] md:mt-[19px] md:text-[clamp(48px,4.65vw,67px)] md:leading-[1.27]"
          >
            <span className="max-md:hidden">THREE WAYS TO</span>
            <span className="md:hidden">3 WAYS TO</span>{" "}
            <span className="block w-fit pr-[.1em] bg-[linear-gradient(transparent_7%,var(--color-yellow)_7%_91%,transparent_91%)]">
              MAKE IT FEEL.
            </span>
          </h1>
          <p className="mt-3 max-w-[330px] text-[14px] leading-[1.4] md:max-w-none md:text-[17px]">
            {view.kind === "samples" &&
              "Explore three creative directions for a neighborhood bakery."}
            {view.kind === "loading" && "Sketching three creative directions for your brief…"}
            {view.kind === "ready" &&
              "Three creative directions made for your brief. Pick one to explore."}
            {view.kind === "error" &&
              "While yours aren’t ready, here are three directions for a neighborhood bakery."}
          </p>
        </section>
        <BriefSummary mascot={mascot[view.kind]} />
      </div>
      {view.kind === "error" && (
        <div
          role="alert"
          className="mt-6 rounded-[5px] border-[1.5px] border-ink bg-pink/20 px-[13px] py-[11px] text-[14px] leading-[1.4] md:px-5"
        >
          <p>{view.message}</p>
          <button
            type="button"
            onClick={view.retry}
            className="mt-2 min-h-11 cursor-pointer rounded-[3px] border-[1.5px] border-ink bg-ink px-5 font-label text-label leading-[normal] font-bold text-white md:min-h-[36px]"
          >
            TRY AGAIN
          </button>
        </div>
      )}
      <p role="status" className="sr-only">
        {view.kind === "loading" && "Sketching your directions. This can take up to a minute."}
        {view.kind === "ready" && "Your directions are ready."}
      </p>
      <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-[22px] md:mt-[46px] md:grid-cols-3 md:gap-[clamp(18px,3.2vw,46px)]">
        {view.kind === "loading"
          ? [1, 2, 3].map((number) => <LoadingCard key={number} number={number} />)
          : (view.kind === "ready" ? view.directions : sampleDirections).map((direction, index) => (
              <DirectionCard key={direction.id} direction={direction} index={index} />
            ))}
      </div>
    </>
  );
}

/** A placeholder in the shape of a direction card, shown while the AI works. */
function LoadingCard({ number }: { number: number }) {
  return (
    <div
      aria-hidden="true"
      className="flex min-w-0 flex-col rounded-[7px] border-[1.5px] border-ink bg-white p-[11px] md:p-3"
    >
      <div className="min-h-[196px] animate-pulse rounded-[3px] bg-ink/10 md:min-h-[206px]" />
      <div className="px-[10px] pt-[15px] pb-[2px] md:pt-[17px]">
        <span className={`${sticker} min-w-[150px] rotate-2 bg-yellow text-label`}>
          SKETCHING {String(number).padStart(2, "0")}…
        </span>
        <div className="mt-3 h-[26px] w-3/4 animate-pulse rounded-[3px] bg-ink/10" />
        <div className="mt-3 h-[14px] w-full animate-pulse rounded-[3px] bg-ink/10" />
        <div className="mt-2 h-[14px] w-2/3 animate-pulse rounded-[3px] bg-ink/10" />
      </div>
    </div>
  );
}
