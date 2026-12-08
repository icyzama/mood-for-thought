import type { Metadata } from "next";
import Link from "next/link";
import { MoodSticker } from "@/components/brand/mood-sticker";
import { SiteFooter } from "@/components/ui/site-footer";
import { SiteHeader } from "@/components/ui/site-header";

export const metadata: Metadata = { title: "Page not found | Mood for Thought" };

/** Shown for any URL that doesn't exist. The sticker uses its "hmm" mood. */
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-ruled">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-start gap-6 px-5 py-12 md:flex-row md:items-center md:gap-12 md:px-[5.2%] md:py-20">
        <MoodSticker
          mood="hmm"
          size={160}
          blink
          className="size-[120px] shrink-0 motion-safe:animate-slap md:size-[160px]"
        />
        <div>
          <h1 className="text-[clamp(34px,10vw,43px)] leading-[1.15] font-extrabold tracking-[-0.035em] md:text-[clamp(44px,4.5vw,64px)]">
            HMM, THIS PAGE
            <br />
            <span className="-ml-[.08em] px-[.08em] highlight-sweep">ISN’T HERE.</span>
          </h1>
          <p className="mt-3 max-w-[520px] text-[15px] leading-[1.45] md:text-[18px]">
            The link may be old or mistyped. Your brief is still safe in this browser.
          </p>
          <Link
            href="/create"
            className="mt-6 inline-flex min-h-11 items-center rounded-[3px] border-[1.5px] border-ink bg-ink px-5 font-label text-[12px] leading-[normal] font-bold text-white"
          >
            BACK TO YOUR BRIEF{" "}
            <span aria-hidden="true" className="ml-[10px]">
              ↗
            </span>
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
