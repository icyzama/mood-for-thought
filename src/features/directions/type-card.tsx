import type { Direction } from "./direction-schema";
import { typePairings } from "./type-pairings";

const label = "font-label text-label font-bold text-stone";

/**
 * The type part of the moodboard. When the direction suggests a font pairing,
 * the "Aa" and the samples are set in those real fonts, with their names, so
 * they can be used straight away. Older directions without one keep the
 * site's heading font and just the description.
 */
export function TypeCard({ direction }: { direction: Direction }) {
  const pairing = direction.typePairing ? typePairings[direction.typePairing] : undefined;

  return (
    <div className="flex flex-col gap-4 rounded-[3px] border-[1.5px] border-ink bg-cream px-[13px] py-3 md:px-5 md:py-4">
      <div className="flex items-center gap-5 md:gap-6">
        <span
          aria-hidden="true"
          className={`text-[clamp(44px,12vw,72px)] leading-none font-extrabold md:text-[clamp(40px,5vw,72px)] ${pairing ? pairing.heading.className : "font-heading"}`}
        >
          Aa
        </span>
        <div>
          <h3 className="text-[18px] leading-[1.25] font-bold">{direction.typeTitle}</h3>
          <p className="mt-1 text-[13px] text-muted">{direction.typeDescription}</p>
        </div>
      </div>
      {pairing && (
        <dl className="grid gap-2 border-t border-dashed border-ink/40 pt-3">
          <div className="flex items-baseline justify-between gap-3">
            <dt className={label}>HEADINGS</dt>
            <dd className={`text-[22px] leading-tight ${pairing.heading.className}`}>
              {pairing.heading.name}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <dt className={label}>BODY</dt>
            <dd className={`text-[16px] leading-snug ${pairing.body.className}`}>
              {pairing.body.name}: the quick idea becomes a brand.
            </dd>
          </div>
        </dl>
      )}
    </div>
  );
}
