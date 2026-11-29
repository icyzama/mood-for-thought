"use client";

import { currentStructuredBrief, useGuestState } from "@/features/guest/guest-store";

const sticker =
  "inline-block rounded-[3px] border-[1.5px] border-ink px-[10px] py-[6px] font-label text-[10px] leading-[1.2] font-bold";

/** Shows how the AI read the visitor's brief. Renders nothing until a brief is structured. */
export function BriefSummary() {
  const brief = currentStructuredBrief(useGuestState());
  if (!brief) return null;

  return (
    <section
      aria-labelledby="brief-summary-title"
      className="relative mt-8 rounded-[7px] border-[1.5px] border-ink bg-white px-[15px] pt-6 pb-4 md:mt-10 md:px-6 md:pt-7 md:pb-5"
    >
      <span className={`${sticker} absolute -top-4 left-[15px] -rotate-2 bg-yellow md:left-6`}>
        WE HEARD
      </span>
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
      <p className="mt-3 font-label text-[10px] leading-[1.4] font-bold text-muted">
        DIRECTIONS MADE FOR YOUR BRIEF ARE COMING SOON. FOR NOW, HERE ARE THE SAMPLES.
      </p>
    </section>
  );
}
