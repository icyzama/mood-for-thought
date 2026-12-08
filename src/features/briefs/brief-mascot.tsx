import { DoodleSparkle } from "@/components/brand/doodles";
import { MoodSticker, type Mood } from "@/components/brand/mood-sticker";

/** Once the brief is this long, there is plenty to work with. */
export const PLENTY_LENGTH = 80;

type Props = { length: number; loading: boolean; error: boolean };

function reaction({ length, loading, error }: Props): { mood: Mood; line: string } {
  if (loading) return { mood: "thinking", line: "Thinking…" };
  if (error) return { mood: "hmm", line: "Hmm. Try again?" };
  if (length === 0) return { mood: "hmm", line: "Go on, spill it." };
  if (length < PLENTY_LENGTH) return { mood: "happy", line: "Ooh, keep going." };
  return { mood: "wink", line: "Plenty to work with!" };
}

/**
 * The Mood Sticker sitting on the brief box, reacting as the visitor types.
 * Pure decoration: the form's own status line already tells screen readers
 * what is happening, so this is hidden from them.
 */
export function BriefMascot(props: Props) {
  const { mood, line } = reaction(props);
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-[40px] right-3 flex items-center gap-2 md:right-5"
    >
      <span
        key={line}
        className="relative rounded-[3px] border-[1.5px] border-ink bg-white px-2 py-1 font-label text-label font-bold motion-safe:animate-word-in"
      >
        {line}
        {/* Little tail pointing at the sticker. */}
        <i className="absolute top-1/2 -right-[6px] size-[9px] -translate-y-1/2 rotate-45 border-t-[1.5px] border-r-[1.5px] border-ink bg-white" />
      </span>
      <span className="relative">
        <MoodSticker
          key={mood}
          mood={mood}
          size={52}
          blink={mood === "happy"}
          // One element runs one animation: thinking bobs, every other mood pops in.
          className={`-rotate-6 ${mood === "thinking" ? "motion-safe:animate-bob" : "motion-safe:animate-pop"}`}
        />
        {mood === "wink" && <DoodleSparkle className="absolute -top-4 -right-4 size-7 text-ink" />}
      </span>
    </div>
  );
}
