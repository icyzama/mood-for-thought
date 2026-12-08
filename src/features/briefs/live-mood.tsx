import { moodPalette, readMoods } from "./mood-reader";

const PLACEHOLDER_SWATCHES = 5;

type Props = {
  brief: string;
  /** The small strip inside the form on phones, instead of the full card. */
  compact?: boolean;
};

/**
 * A live "mood read" of the brief: chips for the moods it hints at and a
 * palette that shifts to match. Word matching only (see mood-reader.ts).
 */
export function LiveMood({ brief, compact = false }: Props) {
  const moods = readMoods(brief);
  const palette = moodPalette(moods);
  const empty = moods.length === 0;

  const swatches = (
    <div className={`flex ${compact ? "h-7 gap-1" : "h-[72px] gap-2"}`}>
      {/* Dashed empty slots until a mood shows up. Swatches keep their slot, so a
          changed color fades rather than jumping. */}
      {(empty ? Array<string | null>(PLACEHOLDER_SWATCHES).fill(null) : palette).map(
        (color, index) => (
          <i
            key={index}
            style={color ? { backgroundColor: color } : undefined}
            className={`grow rounded-[4px] border-[1.5px] motion-safe:transition-colors motion-safe:duration-500 ${
              color ? "border-ink first:grow-[2]" : "border-dashed border-muted/60"
            }`}
          />
        ),
      )}
    </div>
  );

  const chips = (
    <ul className="flex flex-wrap gap-2">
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
  );

  if (compact) {
    return (
      <div className="mt-4 grid gap-2 md:hidden" aria-hidden={empty}>
        {!empty && chips}
        {swatches}
      </div>
    );
  }

  return (
    <section
      aria-labelledby="live-mood-title"
      className="relative rounded-lg border-[1.5px] border-ink bg-cream px-[22px] pt-8 pb-6 max-md:hidden md:px-[26px]"
    >
      {/* Two strips of tape holding the card down. */}
      <i
        aria-hidden="true"
        className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-2 bg-yellow/70 mix-blend-multiply"
      />
      <h2 id="live-mood-title" className="font-label text-label font-bold">
        THE MOOD SO FAR
      </h2>
      <p className="mt-2 text-[14px] leading-[1.45] text-stone">
        {empty
          ? "Start typing. Words like cozy, loud or retro show up here."
          : "Picked up from your words. The real read happens next."}
      </p>
      <div className="mt-4 grid gap-3">
        {!empty && chips}
        {swatches}
      </div>
    </section>
  );
}
