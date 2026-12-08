"use client";

import { BriefMascot } from "@/features/briefs/brief-mascot";
import { moodPalette, readMoods } from "@/features/briefs/mood-reader";
import { useTypewriter } from "@/lib/use-typewriter";

/** Each line has mood words in it, so chips and swatches build up as it types. */
const demoBriefs = [
  "A cozy bakery brand that feels handmade, warm and a little playful.",
  "Loud, retro merch for an arcade bar. Electric, never cheesy.",
  "Calm, minimal packaging for a fresh herbal tea.",
] as const;

const sticker =
  "rounded-[3px] border-[1.5px] border-ink px-[10px] py-[7px] font-label text-label leading-[normal] font-bold text-ink";

/**
 * The landing hero's live demo: a brief types itself and the same mood read
 * as /create turns it into chips and a palette. Decoration only, so the moving
 * parts are hidden from screen readers; reduced motion shows one still example.
 */
export function LiveDemo() {
  const text = useTypewriter(demoBriefs, true);
  const moods = readMoods(text);
  const palette = moodPalette(moods);

  return (
    <aside
      aria-label="Example: a rough brief turning into moods and colors"
      className="relative rounded-lg border-[1.5px] border-ink bg-white shadow-[6px_6px_0_var(--color-ink)]"
    >
      <span className={`${sticker} absolute -top-5 left-[22px] z-10 -rotate-3 bg-pink`}>
        SEE IT WORK
      </span>
      {/* A pretend app window. */}
      <div
        aria-hidden="true"
        className="flex items-center gap-[6px] border-b-[1.5px] border-ink px-4 py-3"
      >
        <i className="size-[11px] rounded-full border border-ink bg-pink" />
        <i className="size-[11px] rounded-full border border-ink bg-yellow" />
        <i className="size-[11px] rounded-full border border-ink bg-green" />
        <span className="ml-auto font-label text-label font-bold text-stone">your-brief.txt</span>
      </div>
      <div aria-hidden="true" className="px-[22px] pt-12 pb-6 md:px-[26px]">
        <div className="relative">
          <BriefMascot length={text.length} loading={false} error={false} />
          <p className="min-h-[96px] rounded-[5px] border-[1.5px] border-ink bg-cream p-[13px] text-[16px] leading-[1.45] md:min-h-[110px] md:text-[17px]">
            {text}
            <span className="ml-[1px] inline-block h-[1.1em] w-[2px] translate-y-[3px] bg-ink motion-safe:animate-pulse" />
          </p>
        </div>
        <p className="mt-5 font-label text-label font-bold">THE MOOD SO FAR</p>
        <ul className="mt-2 flex min-h-[34px] flex-wrap gap-2">
          {moods.map((mood) => (
            <li
              key={mood.name}
              style={{ backgroundColor: mood.colors[0] }}
              className="rounded-[3px] border-[1.5px] border-ink px-2 py-1 font-label text-label font-bold motion-safe:animate-pop"
            >
              <span className="rounded-[2px] bg-white/85 px-1">{mood.name}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex h-12 gap-2 md:h-16">
          {(palette.length ? palette : Array<string | null>(4).fill(null)).map((color, index) => (
            <i
              key={index}
              style={color ? { backgroundColor: color } : undefined}
              className={`grow rounded-[4px] border-[1.5px] motion-safe:transition-colors motion-safe:duration-500 ${
                color ? "border-ink first:grow-[2]" : "border-dashed border-muted/60"
              }`}
            />
          ))}
        </div>
      </div>
      <p className="sr-only">{demoBriefs[0]} Moods: cozy, natural, playful.</p>
    </aside>
  );
}
