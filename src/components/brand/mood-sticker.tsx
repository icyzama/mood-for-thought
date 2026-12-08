import type { ReactNode } from "react";

// The Mood Sticker: the brand mark. See docs/brand.md for how to use it.

export type Mood = "happy" | "thinking" | "wink" | "hmm";

const INK = "#171513";
const CREAM = "#fffdf6";
const PINK = "#f45aa0";

/** The scalloped outline: 12 even bumps around a circle, on a 32 × 32 grid. */
export const STICKER_EDGE =
  "M16 4.4A3 3 0 0 1 21.8 5.95A3 3 0 0 1 26.05 10.2A3 3 0 0 1 27.6 16A3 3 0 0 1 26.05 21.8A3 3 0 0 1 21.8 26.05A3 3 0 0 1 16 27.6A3 3 0 0 1 10.2 26.05A3 3 0 0 1 5.95 21.8A3 3 0 0 1 4.4 16A3 3 0 0 1 5.95 10.2A3 3 0 0 1 10.2 5.95A3 3 0 0 1 16 4.4Z";

const colors: Record<Mood, string> = {
  happy: "#3863db",
  thinking: PINK,
  wink: "#51c59d",
  hmm: "#f7c945",
};

/** Each mood's face. Eyes sit in a group with the "blink" class so they can blink. */
function face(mood: Mood, blink: string): ReactNode {
  switch (mood) {
    case "happy":
      return (
        <>
          <Cheeks />
          <g className={blink}>
            <ellipse cx="12.6" cy="14.1" rx="1.45" ry="1.95" fill={CREAM} />
            <ellipse cx="19.4" cy="14.1" rx="1.45" ry="1.95" fill={CREAM} />
          </g>
          <circle cx="13.1" cy="13.3" r=".45" fill={colors.happy} />
          <circle cx="19.9" cy="13.3" r=".45" fill={colors.happy} />
          <path
            d="M11.9 18.4c2.3 2.9 5.9 2.9 8.2 0"
            fill="none"
            stroke={CREAM}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </>
      );
    case "thinking":
      return (
        <>
          <g className={blink}>
            <ellipse cx="13.6" cy="12.9" rx="1.3" ry="1.75" fill={INK} />
            <ellipse cx="20.2" cy="12.9" rx="1.3" ry="1.75" fill={INK} />
          </g>
          <circle cx="14" cy="12.2" r=".4" fill={CREAM} />
          <circle cx="20.6" cy="12.2" r=".4" fill={CREAM} />
          <ellipse cx="16.4" cy="19.4" rx="1.6" ry="1.9" fill={INK} />
          <circle cx="25" cy="7" r="1.1" fill={CREAM} stroke={INK} strokeWidth=".9" />
          <circle cx="27.8" cy="4.2" r="1.6" fill={CREAM} stroke={INK} strokeWidth=".9" />
        </>
      );
    case "wink":
      return (
        <>
          <Cheeks />
          <path
            d="M11.1 14.5c.95-1.05 2.15-1.05 3.1 0"
            fill="none"
            stroke={INK}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <g className={blink}>
            <ellipse cx="19.4" cy="14.1" rx="1.45" ry="1.95" fill={INK} />
          </g>
          <circle cx="19.9" cy="13.3" r=".45" fill={CREAM} />
          <path d="M11.7 18.2c2.3 3.5 6.3 3.5 8.6 0z" fill={INK} />
        </>
      );
    case "hmm":
      return (
        <>
          <g className={blink}>
            <ellipse cx="12.6" cy="14.4" rx="1.3" ry="1.7" fill={INK} />
            <ellipse cx="19.4" cy="14.4" rx="1.3" ry="1.7" fill={INK} />
          </g>
          <path
            d="M11.1 11.1l2.6-.8M20.9 10.4l2.2 1.1"
            stroke={INK}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M12.6 20c1.4-.9 2.7.9 4.1 0s2.2-.4 2.9.2"
            fill="none"
            stroke={INK}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </>
      );
  }
}

function Cheeks() {
  return (
    <>
      <ellipse cx="10.2" cy="18" rx="1.7" ry="1.05" fill={PINK} opacity=".85" />
      <ellipse cx="21.8" cy="18" rx="1.7" ry="1.05" fill={PINK} opacity=".85" />
    </>
  );
}

type Props = {
  mood?: Mood;
  /** Rendered size in pixels. */
  size?: number;
  /** Below 24px the detailed sticker turns to mush, so use the simple version there. */
  simple?: boolean;
  /** Whether the eyes blink now and then. Off for tiny or repeated stickers. */
  blink?: boolean;
  /** Text for screen readers. Leave empty when the sticker is decoration. */
  label?: string;
  className?: string;
};

/**
 * The brand sticker in one of its four moods. Happy (blue) is the logo; the
 * others are for app states: thinking while the AI works, wink for success,
 * hmm for errors and empty states.
 */
export function MoodSticker({
  mood = "happy",
  size = 32,
  simple = false,
  blink = false,
  label,
  className = "",
}: Props) {
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };

  if (simple) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className={className} {...a11y}>
        <path
          d={STICKER_EDGE}
          fill={colors[mood]}
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="12.6" cy="14" r="1.9" fill={CREAM} />
        <circle cx="19.4" cy="14" r="1.9" fill={CREAM} />
        <path
          d="M11.8 18.4c2.2 3 6.2 3 8.4 0"
          fill="none"
          stroke={CREAM}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    // The wider viewBox leaves room for the border and shadow around the 32 × 32 shape.
    <svg width={size} height={size} viewBox="-1.5 -1.5 36 36" className={className} {...a11y}>
      {/* Shadow, ink outline and cream die-cut border are strokes of one shape, so they stay even. */}
      <path
        d={STICKER_EDGE}
        transform="translate(1.2 1.5)"
        fill={INK}
        stroke={INK}
        strokeWidth="4.6"
        strokeLinejoin="round"
      />
      <path d={STICKER_EDGE} fill={INK} stroke={INK} strokeWidth="4.6" strokeLinejoin="round" />
      <path d={STICKER_EDGE} fill={CREAM} stroke={CREAM} strokeWidth="2.6" strokeLinejoin="round" />
      <path d={STICKER_EDGE} fill={colors[mood]} />
      <path
        d="M9.3 10.3a8.4 8.4 0 0 1 4.9-3.9"
        fill="none"
        stroke="#fff"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity=".8"
      />
      {face(mood, blink ? "motion-safe:animate-blink [transform-box:fill-box] origin-center" : "")}
    </svg>
  );
}
