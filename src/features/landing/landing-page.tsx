import Link from "next/link";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/ui/site-footer";
import { SiteHeader } from "@/components/ui/site-header";

const steps = [
  {
    number: "01",
    title: "DUMP THE IDEA",
    description: "Tell us what you’re making. A sentence or a brain dump both work.",
    color: "bg-green",
  },
  {
    number: "02",
    title: "FIND YOUR DIRECTION",
    description: "Explore three distinct creative directions shaped around your brief.",
    color: "bg-yellow",
  },
  {
    number: "03",
    title: "MAKE IT YOURS",
    description: "Refine your favorite and collect references for your moodboard.",
    color: "bg-pink",
  },
];

const swatches = ["bg-green", "bg-yellow", "bg-pink", "bg-blue"];

const sticker =
  "inline-block rotate-2 rounded-[3px] border-[1.5px] border-ink px-[10px] py-[7px] font-label text-[10px] leading-[normal] font-bold text-ink motion-safe:hover:animate-wiggle";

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
      className={`group/button inline-flex min-h-[50px] items-center justify-center gap-3 rounded-[4px] border-[1.5px] border-ink px-5 font-label text-[12px] leading-[normal] font-bold hover:opacity-[.82] motion-safe:transition-[translate,box-shadow,opacity] motion-safe:duration-180 motion-safe:hover:-translate-y-[3px] motion-safe:hover:shadow-[0_4px_0_var(--color-green)] motion-safe:focus-visible:-translate-y-[3px] motion-safe:focus-visible:shadow-[0_4px_0_var(--color-green)] motion-safe:active:translate-y-0 motion-safe:active:shadow-none ${yellow ? "bg-yellow text-ink" : "bg-ink text-white"} ${className}`}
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
              <span className="-ml-[5px] inline-block px-[5px] highlight-sweep">LITTLE MESS.</span>
            </h1>
            <p className="mb-[30px] max-w-[630px] text-[16px] leading-[1.45] md:mb-7 md:text-[20px]">
              Turn a rough idea into a creative direction. Explore the mood, colors, and visual
              world behind your next brand.
            </p>
            <StartButton className="max-md:w-full">LET’S FIND YOUR DIRECTION</StartButton>
            <small className="mt-4 block font-label text-[9px] leading-[normal] font-bold md:mt-5 md:text-[10px]">
              NO ACCOUNT NEEDED TO EXPLORE
            </small>
          </div>
          <div className="relative pt-[55px] motion-safe:animate-entrance-late md:pt-[93px]">
            <span className={`${sticker} absolute top-[33px] -left-[30px] bg-pink max-md:hidden`}>
              NO PERFECT PROMPT NEEDED
            </span>
            <aside
              aria-label="Creative direction preview"
              className="group relative min-h-[275px] rounded-lg border-[1.5px] border-ink bg-ink px-[22px] pt-7 pb-5 text-white md:min-h-[390px] md:px-[30px] md:pt-10 md:pb-[26px]"
            >
              <span className={`${sticker} absolute -top-5 left-[22px] bg-pink`}>
                A LITTLE PREVIEW
              </span>
              <h2 className="font-heading text-[29px] leading-[1.15] font-extrabold md:text-[35px]">
                THE CREATIVE
                <br />
                <strong className="text-[43px] text-yellow md:text-[55px]">SPARK</strong>
              </h2>
              <p className="mt-[18px] max-w-[335px] text-[14px] leading-[1.4] md:mt-[22px] md:text-[18px]">
                From a brain dump to a brand world worth exploring.
              </p>
              <div className="mt-[30px] flex gap-[11px] md:mt-16 md:gap-[14px]" aria-hidden="true">
                {swatches.map((color, index) => (
                  <i
                    key={color}
                    className={`h-[45px] flex-1 rounded-[5px] md:h-[70px] ${color} motion-safe:transition-[translate] motion-safe:duration-200 ${index % 2 === 0 ? "motion-safe:group-hover:-translate-y-[5px]" : "motion-safe:group-hover:translate-y-[5px]"}`}
                  />
                ))}
              </div>
              <small className="mt-3 hidden font-label text-[10px] leading-[normal] font-bold md:block">
                01 &nbsp;/&nbsp; IDEA TO DIRECTION
              </small>
            </aside>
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
            FROM MESSY TO MEANINGFUL.
          </h2>
          <p className="mt-4 text-[14px] md:mt-[18px] md:text-[18px]">
            A little structure for your next big idea.
          </p>
          <div className="mt-[30px] grid grid-cols-1 gap-5 md:mt-[54px] md:grid-cols-3 md:gap-[30px]">
            {steps.map((step) => (
              <article
                key={step.number}
                className="min-h-[145px] rounded-[6px] border-[1.5px] border-ink bg-cream px-[18px] py-3 md:min-h-[246px] md:px-[22px] md:py-5 motion-safe:animate-on-scroll motion-safe:transition-[translate,box-shadow] motion-safe:duration-200 motion-safe:hover:-translate-y-[5px] motion-safe:hover:shadow-[5px_5px_0_var(--color-ink)]"
              >
                <span className={`${sticker} min-w-[52px] ${step.color}`}>{step.number}</span>
                <h3 className="mt-[14px] mb-2 font-heading text-[19px] leading-[normal] font-bold md:mt-[30px] md:mb-[14px] md:text-[23px]">
                  {step.title}
                </h3>
                <p className="text-[14px] leading-[1.45] md:text-[16px]">{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-[30px] min-h-[160px] gap-6 rounded-[6px] bg-ink p-[18px] text-white md:mt-[66px] md:flex md:items-center md:justify-between md:p-8">
          <div>
            <h2 className="font-heading text-[23px] leading-[normal] font-extrabold md:text-[36px]">
              READY WHEN YOU ARE.
            </h2>
            <p className="mt-[7px] text-[14px] md:mt-3 md:text-[16px]">
              Your next idea doesn’t have to start perfect.
            </p>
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
