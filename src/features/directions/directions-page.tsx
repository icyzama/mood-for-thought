import Link from "next/link";
import { SiteFooter } from "@/components/ui/site-footer";
import { SiteHeader } from "@/components/ui/site-header";
import { NewBriefButton } from "@/features/briefs/new-brief-button";
import { DirectionsBoard } from "./directions-board";

export function DirectionsPage() {
  return (
    <div className="min-h-screen bg-ruled">
      <SiteHeader action={<NewBriefButton />} />
      <main className="mx-auto max-w-[1440px] px-5 py-8 md:pt-[39px] md:pr-[3%] md:pb-10 md:pl-[5.2%]">
        <DirectionsBoard />
        <Link
          href="/create"
          className="mt-7 inline-flex min-h-11 items-center font-label text-[11px] leading-[normal] font-bold underline underline-offset-3"
        >
          ← EDIT YOUR BRIEF
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
