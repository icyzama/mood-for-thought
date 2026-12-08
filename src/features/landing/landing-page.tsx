import Link from "next/link";
import type { ReactNode } from "react";
import { DoodleSparkle, DoodleSquiggle } from "@/components/brand/doodles";
import { MoodSticker } from "@/components/brand/mood-sticker";
import { SiteFooter } from "@/components/ui/site-footer";
import { SiteHeader } from "@/components/ui/site-header";
import { LiveDemo } from "./live-demo";
import { RotatingWord } from "./rotating-word";

const steps = [
  {
    number: "01",
    title: "DUMP THE IDEA",
    description: "Tell us what you’re making. A sentence or a brain dump both work.",
    color: "bg-green",
    art: "note",
  },
  {
    number: "02",
    title: "FIND YOUR DIRECTION",
    description: "Explore three distinct creative directions shaped around your brief.",
    color: "bg-yellow",
    art: "directions",
  },
  {
    number: "03",
    title: "MAKE IT YOURS",
    description: "Refine your favorite and collect references for your moodboard.",
    color: "bg-pink",
    art: "board",
  },
] as const;

/** A tiny picture for each How it works step, drawn with plain shapes. */
function StepArt({ art }: { art: (typeof steps)[number]["art"] }) {
  if (art === "note") {
    // A scribbled sticky note: the messy brief.
    return (
      <div className="relative h-full -rotate-2 rounded-[4px] border-[1.5px] border-ink bg-yellow/60 p-3">
        <i className="absolute -top-2 left-1/2 h-4 w-12 -translate-x-1/2 rotate-3 bg-white/70" />
        <svg viewBox="0 0 160 60" className="h-full w-full text-ink" aria-hidden="true">
          <path
            d="M6 12C30 6 52 16 78 10S120 6 150 12M6 30C26 24 48 34 70 28M6 48C40 42 70 52 110 44"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray={1}
            className="motion-safe:animate-draw"
          />
        </svg>
      </div>
    );
  }
  if (art === "directions") {
    // Three direction cards fanned out.
    return (
      <div className="relative h-full">
        {[
          "left-[6%] -rotate-6 bg-green",
          "left-[34%] rotate-1 bg-pink z-10",
          "left-[62%] rotate-6 bg-yellow",
        ].map((place) => (
          <div
            key={place}
            className={`absolute top-1 h-[88%] w-[32%] rounded-[4px] border-[1.5px] border-ink p-2 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1 ${place}`}
          >
            <i className="block h-3 w-1/2 rounded-[2px] bg-white" />
            <i className="mt-2 block h-2 w-4/5 rounded-[2px] bg-ink/80" />
            <i className="mt-1 block h-2 w-3/5 rounded-[2px] bg-ink/80" />
          </div>
        ))}
      </div>
    );
  }
  // A mini moodboard grid.
  return (
    <div className="grid h-full grid-cols-4 grid-rows-2 gap-[6px]">
      <i className="col-span-2 row-span-2 rounded-[4px] border-[1.5px] border-ink bg-clay" />
      <i className="rounded-[4px] border-[1.5px] border-ink bg-blue" />
      <i className="rounded-[4px] border-[1.5px] border-ink bg-yellow" />
      <i className="col-span-2 rounded-[4px] border-[1.5px] border-ink bg-green" />
    </div>
  );
}

const sticker =
  "inline-block rotate-2 rounded-[3px] border-[1.5px] border-ink px-[10px] py-[7px] font-label text-label leading-[normal] font-bold text-ink motion-safe:hover:animate-wiggle";

function StartButton({
  children,
  yellow = false,
  className = "",
}: {
  children: ReactNode;
  yellow?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/create"
      className={`group/button inline-flex min-h-[50px] items-center justify-center gap-3 rounded-[4px] border-[1.5px] border-ink px-5 font-label text-action leading-[normal] font-bold hover:opacity-[.82] motion-safe:transition-[translate,box-shadow,opacity] motion-safe:duration-180 motion-safe:hover:-translate-y-[3px] motion-safe:hover:shadow-[0_4px_0_var(--color-green)] motion-safe:focus-visible:-translate-y-[3px] motion-safe:focus-visible:shadow-[0_4px_0_var(--color-green)] motion-safe:active:translate-y-0 motion-safe:active:shadow-none ${yellow ? "bg-yellow text-ink" : "bg-ink text-white"} ${className}`}
    >
      {children}{" "}
      <span
        aria-hidden="true"
        className="motion-safe:transition-[translate] motion-safe:duration-180 motion-safe:group-hover/button:translate-x-[3px] motion-safe:group-hover/button:-translate-y-[3px] motion-safe:group-focus-visible/button:translate-x-[3px] motion-safe:group-focus-visible/button:-translate-y-[3px]"
      >
        ↗
      </span>
    </Link>
  );
}

export function LandingPage() {
  return (
    <div className="min-h-screen bg-ruled">
      <SiteHeader introLogo action={<StartButton yellow>START CREATING</StartButton>} />
      <main className="mx-auto max-w-[1440px] px-5 pb-[30px] md:px-[5.4%] md:pb-[66px]">
        <section
          aria-labelledby="landing-title"
          className="pt-[35px] md:grid md:min-h-[678px] md:grid-cols-[minmax(0,1fr)_minmax(300px,450px)] md:items-start md:gap-[55px] md:pt-[51px]"
        >
          <div className="motion-safe:animate-entrance">
            <span className={`${sticker} bg-green`}>YOUR CREATIVE SIDEKICK</span>
            <h1
              id="landing-title"
              className="mt-[25px] mb-6 font-heading text-[clamp(34px,11vw,43px)] leading-[1.25] font-extrabold tracking-[-0.035em] md:text-[clamp(46px,5.3vw,76px)] md:leading-[1.22]"
            >
              GOOD IDEAS
              <br />
              START WITH A
              <br />
              <RotatingWord />
            </h1>
            <p className="mb-[30px] max-w-[630px] text-[16px] leading-[1.45] md:mb-7 md:text-[20px]">
              Turn a rough idea into a creative direction. Explore the mood, colors, and visual
              world behind your next brand.
            </p>
            <StartButton className="max-md:w-full">LET’S FIND YOUR DIRECTION</StartButton>
            <small className="mt-4 block font-label text-label leading-[normal] font-bold md:mt-5">
              NO ACCOUNT NEEDED TO EXPLORE
            </small>
          </div>
          <div className="relative pt-[55px] motion-safe:animate-entrance-late md:pt-[93px]">
            <LiveDemo />
          </div>
        </section>

        <section
          id="how-it-works"
          aria-labelledby="how-title"
          className="mt-[50px] scroll-mt-6 md:mt-0 md:border-t md:border-ink md:pt-11"
        >
          <span className={`${sticker} bg-yellow`}>HOW IT WORKS</span>
          <h2
            id="how-title"
            className="mt-[25px] font-heading text-[34px] leading-[1.15] font-extrabold tracking-[-0.025em] md:mt-[34px] md:text-[clamp(34px,3.35vw,48px)]"
          >
            FROM MESSY TO{" "}
            <span className="relative inline-block">
              MEANINGFUL.
              <DoodleSquiggle className="absolute -bottom-2 left-0 h-3 w-full text-pink" />
            </span>
          </h2>
          <p className="mt-4 text-[14px] md:mt-[18px] md:text-[18px]">
            A little structure for your next big idea.
          </p>
          <div className="mt-[30px] grid grid-cols-1 gap-5 md:mt-[54px] md:grid-cols-3 md:gap-[30px]">
            {steps.map((step) => (
              <article
                key={step.number}
                className="group flex min-h-[145px] flex-col rounded-[6px] border-[1.5px] border-ink bg-cream px-[18px] py-3 md:min-h-[246px] md:px-[22px] md:py-5 motion-safe:animate-on-scroll motion-safe:transition-[translate,box-shadow] motion-safe:duration-200 motion-safe:hover:-translate-y-[5px] motion-safe:hover:shadow-[5px_5px_0_var(--color-ink)]"
              >
                <span className={`${sticker} min-w-[52px] self-start ${step.color}`}>
                  {step.number}
                </span>
                <h3 className="mt-[14px] mb-2 font-heading text-[19px] leading-[normal] font-bold md:mt-[30px] md:mb-[14px] md:text-[23px]">
                  {step.title}
                </h3>
                <p className="text-[14px] leading-[1.45] md:text-[16px]">{step.description}</p>
                <div aria-hidden="true" className="mt-5 h-[92px] md:mt-auto md:pt-6 md:h-[124px]">
                  <StepArt art={step.art} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-[30px] min-h-[160px] gap-6 rounded-[6px] bg-ink p-[18px] text-white md:mt-[66px] md:flex md:items-center md:justify-between md:p-8">
          <div className="flex items-center gap-5">
            <span aria-hidden="true" className="relative shrink-0 max-md:hidden">
              <MoodSticker mood="wink" size={72} blink className="-rotate-6" />
              <DoodleSparkle className="absolute -top-4 -right-4 size-8 text-yellow" />
            </span>
            <div>
              <h2 className="font-heading text-[23px] leading-[normal] font-extrabold md:text-[36px]">
                READY WHEN YOU ARE.
              </h2>
              <p className="mt-[7px] text-[14px] md:mt-3 md:text-[16px]">
                Your next idea doesn’t have to start perfect.
              </p>
            </div>
          </div>
          <StartButton yellow className="mt-5 w-full md:mt-0 md:w-auto md:min-w-[240px]">
            START A NEW BRIEF
          </StartButton>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
