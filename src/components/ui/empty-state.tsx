import Link from "next/link";
import type { ReactNode } from "react";
import { MoodSticker } from "@/components/brand/mood-sticker";

type Props = {
  /** First line of the headline. */
  title: string;
  /** Second line, set on the yellow highlighter. */
  highlight: string;
  children: ReactNode;
  action: { href: string; label: string };
};

/**
 * A friendly "nothing here" screen: the hmm Mood Sticker, a two-line
 * headline and one clear next step. Used by the 404 page and by boards or
 * directions that aren't in this browser.
 */
export function EmptyState({ title, highlight, children, action }: Props) {
  return (
    <div className="flex flex-col items-start gap-6 py-6 md:flex-row md:items-center md:gap-12 md:py-14">
      <MoodSticker
        mood="hmm"
        size={160}
        blink
        className="size-[120px] shrink-0 motion-safe:animate-slap md:size-[160px]"
      />
      <div>
        <h1 className="text-[clamp(34px,10vw,43px)] leading-[1.15] font-extrabold tracking-[-0.035em] md:text-[clamp(44px,4.5vw,64px)]">
          {title}
          <br />
          <span className="-ml-[.08em] px-[.08em] highlight-sweep">{highlight}</span>
        </h1>
        <p className="mt-3 max-w-[520px] text-[15px] leading-[1.45] md:text-[18px]">{children}</p>
        <Link
          href={action.href}
          className="mt-6 inline-flex min-h-11 items-center rounded-[3px] border-[1.5px] border-ink bg-ink px-5 font-label text-action leading-[normal] font-bold text-white"
        >
          {action.label}{" "}
          <span aria-hidden="true" className="ml-[10px]">
            ↗
          </span>
        </Link>
      </div>
    </div>
  );
}
