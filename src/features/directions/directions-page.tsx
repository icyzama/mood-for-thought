import Link from "next/link";
import { SiteFooter } from "@/components/ui/site-footer";
import { SiteHeader } from "@/components/ui/site-header";
import { BriefSummary } from "@/features/briefs/brief-summary";
import { NewBriefButton } from "@/features/briefs/new-brief-button";
import { DirectionCard } from "./direction-card";
import { sampleDirections } from "./sample-directions";
import { sticker } from "./styles";

export function DirectionsPage() {
  return (
    <div className="min-h-screen bg-ruled">
      <SiteHeader action={<NewBriefButton />} />
      <main className="mx-auto max-w-[1440px] px-5 py-8 md:pt-[39px] md:pr-[3%] md:pb-10 md:pl-[5.2%]">
        <section aria-labelledby="directions-title" className="relative">
          <span
            className={`${sticker} min-w-[145px] rotate-3 bg-green text-left text-[9px] md:min-w-[159px] md:text-center md:text-[10px]`}
          >
            SAMPLE DIRECTIONS
          </span>
          {/* A second, wider breakpoint from the original design keeps this sticker clear of the title. */}
          <span
            className={`${sticker} absolute top-0 right-0 min-w-[199px] -rotate-4 bg-pink text-[10px] max-md:hidden min-[1001px]:top-[48px] min-[1001px]:right-[5%]`}
          >
            EXAMPLE: BAKERY BRAND
          </span>
          <h1
            id="directions-title"
            className="mt-4 text-[clamp(32px,11vw,43px)] leading-[1.3] font-extrabold tracking-[-0.035em] md:mt-[19px] md:text-[clamp(48px,4.65vw,67px)] md:leading-[1.27]"
          >
            <span className="max-md:hidden">THREE WAYS TO</span>
            <span className="md:hidden">3 WAYS TO</span>{" "}
            <span className="block w-[min(100%,625px)] bg-[linear-gradient(transparent_7%,var(--color-yellow)_7%_91%,transparent_91%)]">
              MAKE IT FEEL.
            </span>
          </h1>
          <p className="mt-3 max-w-[330px] text-[14px] leading-[1.4] md:max-w-none md:text-[17px]">
            Explore three creative directions for a neighborhood bakery.
          </p>
        </section>
        <BriefSummary />
        <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-[22px] md:mt-[46px] md:grid-cols-3 md:gap-[clamp(18px,3.2vw,46px)]">
          {sampleDirections.map((direction, index) => (
            <DirectionCard key={direction.id} direction={direction} index={index} />
          ))}
        </div>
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
