/*
 * Hand-drawn marks for a sketchbook feel. Each path draws itself in once
 * (motion-safe only); without motion they simply show, fully drawn.
 * They are decoration, so screen readers skip them.
 */

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  pathLength: 1,
  strokeDasharray: 1,
  className: "motion-safe:animate-draw",
} as const;

type Props = { className?: string };

/** A loose, curling arrow that points down and to the left. */
export function DoodleArrow({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <path
        {...stroke}
        strokeWidth={2.5}
        d="M104 8C112 44 92 70 62 74C38 77 26 64 36 54C48 42 66 60 58 82C52 98 36 106 18 110"
      />
      <path {...stroke} strokeWidth={2.5} d="M30 100L17 110L33 114" />
    </svg>
  );
}

/** A wobbly underline. Stretches to the width it is given. */
export function DoodleSquiggle({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 200 16" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path {...stroke} strokeWidth={3.5} d="M3 10C25 3 38 14 60 8S98 3 120 9S160 14 197 6" />
    </svg>
  );
}

/** Three little burst lines, like a sticker saying "ta-da". */
export function DoodleSparkle({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path {...stroke} strokeWidth={2.5} d="M20 4V13M33 10L27 17M36 26H28" />
    </svg>
  );
}
