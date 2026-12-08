"use client";

import { MoodSticker, type Mood } from "@/components/brand/mood-sticker";
import { currentStructuredBrief, useGuestState } from "@/features/guest/guest-store";

const sticker =
  "inline-block rounded-[3px] border-[1.5px] border-ink px-[10px] py-[6px] font-label text-label leading-[1.2] font-bold";

/** Shown on the sample directions, before the visitor has a brief of their own. */
const sampleBrief = {
  projectName: "Neighborhood bakery",
  summary: "A warm, modern brand for a local bakery. Welcoming and handmade, but not too rustic.",
  feelings: ["Warm", "Handmade", "Modern"],
};

type Props = {
  /** How the mascot on the note's corner feels, with what it says. */
  mascot: { mood: Mood; line: string };
};

/**
 * How the AI read the visitor's brief, as a note taped beside the headline,
 * with the Mood Sticker reacting on its corner. Without a brief it shows the
 * sample bakery brief the example directions were made for.
 */
export function BriefSummary({ mascot }: Props) {
  const structured = currentStructuredBrief(useGuestState());
  const brief = structured ?? sampleBrief;

  return (
    <section
      aria-labelledby="brief-summary-title"
      className="relative mt-12 rounded-[7px] border-[1.5px] border-ink bg-white px-[15px] pt-7 pb-4 md:mt-0 md:rotate-1 md:px-6 md:pt-8 md:pb-5 md:shadow-[5px_5px_0_var(--color-ink)]"
    >
      {/* A strip of tape holding the note down. */}
      <i
        aria-hidden="true"
        className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3 bg-yellow/70 mix-blend-multiply max-md:hidden"
      />
      <span className={`${sticker} absolute -top-4 left-[15px] -rotate-2 bg-yellow md:left-6`}>
        {structured ? "WE HEARD" : "EXAMPLE BRIEF"}
      </span>
      <div
        aria-hidden="true"
        className="absolute -top-10 right-3 flex items-center gap-2 md:-top-11 md:-right-4"
      >
        <span
          key={mascot.line}
          className="rounded-[3px] border-[1.5px] border-ink bg-white px-2 py-1 font-label text-label font-bold motion-safe:animate-word-in"
        >
          {mascot.line}
        </span>
        <MoodSticker
          key={mascot.mood}
          mood={mascot.mood}
          size={52}
          blink={mascot.mood === "happy"}
          className={`-rotate-6 ${mascot.mood === "thinking" ? "motion-safe:animate-bob" : "motion-safe:animate-pop"}`}
        />
      </div>
      <h2 id="brief-summary-title" className="text-[20px] leading-[1.2] font-bold md:text-[24px]">
        {brief.projectName}
      </h2>
      <p className="mt-2 max-w-[760px] text-[14px] leading-[1.4] md:text-[16px]">{brief.summary}</p>
      <ul aria-label="Feelings" className="mt-3 flex flex-wrap gap-2">
        {brief.feelings.map((feeling) => (
          <li key={feeling} className={`${sticker} bg-green uppercase`}>
            {feeling}
          </li>
        ))}
      </ul>
    </section>
  );
}
