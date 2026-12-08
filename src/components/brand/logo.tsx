import { MoodSticker } from "./mood-sticker";

type Props = {
  /** Plays the "slap on" intro once when the logo first appears. */
  intro?: boolean;
};

/** The header lockup: the happy sticker plus the wordmark with a smile under THOUGHT. */
export function Logo({ intro = false }: Props) {
  return (
    <span className="group/logo flex items-center gap-[10px] font-heading text-[15px] leading-[normal] font-extrabold tracking-[-0.02em] whitespace-nowrap md:text-[18px]">
      <span
        className={`inline-flex motion-safe:group-hover/logo:animate-wiggle ${intro ? "motion-safe:animate-slap" : ""}`}
      >
        <MoodSticker blink size={34} className="size-[30px] md:size-[34px]" />
      </span>
      <span>
        MOOD FOR {/* The smile under THOUGHT echoes the sticker's smile. */}
        <span className="relative after:absolute after:inset-x-[4%] after:-bottom-[6px] after:h-[6px] after:rounded-b-full after:border-[2.5px] after:border-t-0 after:border-blue">
          THOUGHT
        </span>
      </span>
    </span>
  );
}
