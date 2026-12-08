"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { SiteFooter } from "@/components/ui/site-footer";
import { DoodleArrow, DoodleSquiggle } from "@/components/brand/doodles";
import { SiteHeader } from "@/components/ui/site-header";
import {
  currentStructuredBrief,
  updateGuestState,
  useGuestState,
} from "@/features/guest/guest-store";
import { postJson } from "@/lib/post-json";
import { useTypewriter } from "@/lib/use-typewriter";
import { z } from "zod";
import { projectTypes, useBriefDraft, type ProjectType } from "./brief-draft";
import { BRIEF_MAX_LENGTH, structuredBriefSchema } from "./brief-schema";

/** The character counter appears once the brief gets this close to the limit. */
const COUNTER_FROM = BRIEF_MAX_LENGTH - 500;
import { BriefMascot } from "./brief-mascot";
import { LiveMood } from "./live-mood";
import { NewBriefButton } from "./new-brief-button";

type Status = { kind: "idle" } | { kind: "loading" } | { kind: "error"; message: string };

const structureResponseSchema = z.object({ brief: structuredBriefSchema });

const sticker =
  "rounded-[3px] border-[1.5px] border-ink px-[10px] py-[6px] font-label leading-[1.2] font-bold text-ink motion-safe:hover:animate-wiggle";

/** Ideas the empty brief box types out, one after another. */
const placeholderIdeas = [
  "I’m building a warm, modern brand for a neighborhood bakery. Welcoming and handmade, but not too rustic.",
  "A zine about city birds. Funny, a bit punk, printed in two colors.",
  "Packaging for a calm, minimal skincare line that still feels friendly.",
  "A loud retro poster for our school’s 90s night.",
] as const;

/** One-tap starting points, shown while the brief box is empty. */
const exampleBriefs: { label: string; brief: string; types: readonly ProjectType[] }[] = [
  {
    label: "COFFEE CART",
    brief:
      "A late-night coffee cart for students. Cozy and a little electric, cheap enough to visit every day.",
    types: ["Branding"],
  },
  {
    label: "HOT SAUCE",
    brief:
      "Packaging for a small-batch hot sauce made by two sisters. Loud, funny and a little dangerous.",
    types: ["Packaging"],
  },
  {
    label: "BIKE NIGHT",
    brief:
      "Posters and social posts for a free community bike repair night. Friendly and DIY, never preachy.",
    types: ["Poster", "Social"],
  },
];

const steps = [
  {
    title: "We read your idea",
    body: "We pull out who it’s for, how it should feel and what it has to include.",
    color: "bg-green",
  },
  {
    title: "You get three directions",
    body: "Each one has a mood, colors and type, and a reason it fits.",
    color: "bg-yellow",
  },
  {
    title: "Remix it, then build a board",
    body: "Ask for changes in plain words, then pin real photos to a moodboard.",
    color: "bg-pink",
  },
];

export function BriefPage() {
  const router = useRouter();
  const { draft, setDraft } = useBriefDraft();
  const { brief, types } = draft;
  const guestState = useGuestState();
  const [notice, setNotice] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const loading = status.kind === "loading";
  const [focused, setFocused] = useState(false);
  const placeholder = useTypewriter(placeholderIdeas, !focused && !brief);

  function toggleType(type: ProjectType) {
    setDraft((draft) => ({
      ...draft,
      types: draft.types.includes(type)
        ? draft.types.filter((item) => item !== type)
        : [...draft.types, type],
    }));
  }

  async function previewDirections(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    if (!brief.trim()) {
      setNotice("Describe your idea before previewing directions.");
      document.getElementById("brief")?.focus();
      return;
    }
    setNotice("");

    // Already structured this exact brief? Skip the AI call.
    if (currentStructuredBrief(guestState)) {
      router.push("/create/directions");
      return;
    }

    setStatus({ kind: "loading" });
    const source = { brief: brief.trim(), types };
    const result = await postJson(
      "/api/briefs/structure",
      source,
      structureResponseSchema,
      "Something went wrong reading your brief. Please try again.",
    );
    if ("error" in result) {
      setStatus({ kind: "error", message: result.error });
      return;
    }
    const { brief: structured } = result.data;
    updateGuestState((state) => ({ ...state, structured: { source, brief: structured } }));
    setStatus({ kind: "idle" });
    router.push("/create/directions");
  }

  return (
    <div className="min-h-screen bg-ruled">
      <SiteHeader action={<NewBriefButton />} />
      <main className="m-auto max-w-[1440px] px-5 pt-7 pb-12 md:px-[5.2%] md:pt-9 md:pb-16">
        <section aria-labelledby="hero-title" className="relative">
          <span className={`${sticker} inline-block rotate-3 bg-green text-label`}>START HERE</span>
          <h1
            id="hero-title"
            className="mt-5 text-[clamp(34px,11vw,46px)] leading-[1.2] font-extrabold tracking-[-0.035em] md:mt-4 md:text-[clamp(40px,4vw,58px)] md:leading-[1.25]"
          >
            <span className="max-md:hidden">EVERY BIG IDEA </span>
            <span className="md:hidden">
              BIG IDEAS
              <br />
            </span>
            <span className="-ml-[.08em] highlight-sweep px-[.08em] max-md:mt-[5px] max-md:inline-block">
              <span className="max-md:hidden">STARTS MESSY.</span>
              <span className="md:hidden">START MESSY.</span>
            </span>
          </h1>
          <p className="mt-3 max-w-[640px] text-[15px] leading-[1.45] md:text-[18px]">
            Drop your rough idea. We’ll find its feeling, shape a few directions, and gather real
            references.
          </p>
          {/* A sticker note with a doodled arrow down to the brief box. */}
          <div
            aria-hidden="true"
            className="absolute top-[140px] left-[min(680px,58%)] max-md:hidden"
          >
            <span
              className={`${sticker} absolute -top-[16px] left-[80px] -rotate-3 bg-pink text-label whitespace-nowrap`}
            >
              NO PERFECT PROMPT NEEDED
            </span>
            <DoodleArrow className="w-[95px] text-ink" />
          </div>
        </section>

        <div className="mt-10 grid gap-10 md:mt-12 md:grid-cols-[minmax(0,811fr)_minmax(0,435fr)] md:items-start md:gap-[39px]">
          <section
            aria-labelledby="brief-title"
            className="relative rounded-lg border-[1.5px] border-ink bg-white px-[19px] pt-[25px] pb-4 md:px-[34px] md:pt-7 md:pb-6"
          >
            <span
              className={`${sticker} absolute -top-[15px] left-[18px] inline-block rotate-2 bg-yellow text-label md:-top-5 md:left-[26px]`}
            >
              YOUR BRIEF
            </span>
            <h2
              id="brief-title"
              className="text-[23px] font-bold tracking-[-0.025em] md:text-[29px]"
            >
              Tell us what you’re making
            </h2>
            <p className="mt-1 text-[14px] text-muted">A sentence or a brain dump both work.</p>
            <form onSubmit={previewDirections}>
              <label className="sr-only" htmlFor="brief">
                Describe your creative idea
              </label>
              <div className="relative mt-14 md:mt-12">
                <BriefMascot
                  length={brief.trim().length}
                  loading={loading}
                  error={status.kind === "error"}
                />
                <textarea
                  id="brief"
                  required
                  value={brief}
                  onChange={(event) => {
                    const value = event.target.value;
                    setDraft((draft) => ({ ...draft, brief: value }));
                    setNotice("");
                    if (status.kind === "error") setStatus({ kind: "idle" });
                  }}
                  maxLength={BRIEF_MAX_LENGTH}
                  aria-describedby={brief.length >= COUNTER_FROM ? "brief-count" : undefined}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  placeholder={placeholder}
                  className="block h-[173px] w-full resize-y rounded-[5px] border-[1.5px] border-ink bg-cream p-[13px] text-[16px] leading-[1.45] placeholder:text-muted placeholder:opacity-100 md:mt-[25px] md:h-[135px] md:px-[18px] md:py-[17px] md:text-[17px]"
                />
              </div>
              {!brief.trim() && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="font-label text-label font-bold text-stone">OR TRY:</span>
                  {exampleBriefs.map((example) => (
                    <button
                      key={example.label}
                      type="button"
                      disabled={loading}
                      onClick={() => {
                        setDraft({ brief: example.brief, types: [...example.types] });
                        setNotice("");
                        document.getElementById("brief")?.focus();
                      }}
                      className={`${sticker} min-h-11 cursor-pointer bg-paper text-label md:min-h-9`}
                    >
                      {example.label}
                    </button>
                  ))}
                </div>
              )}
              {brief.length >= COUNTER_FROM && (
                <p
                  id="brief-count"
                  className={`mt-1 text-right font-label text-label font-bold ${brief.length >= BRIEF_MAX_LENGTH ? "text-ink" : "text-stone"}`}
                >
                  {brief.length.toLocaleString("en")} / {BRIEF_MAX_LENGTH.toLocaleString("en")}
                  {brief.length >= BRIEF_MAX_LENGTH && " · THAT’S THE LIMIT"}
                </p>
              )}
              {brief.trim() && <LiveMood brief={brief} compact />}
              <fieldset className="mt-6">
                <legend className="mb-2 font-label text-label font-bold">TYPE OF PROJECT</legend>
                <div className="flex flex-wrap gap-2">
                  {projectTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      aria-pressed={types.includes(type)}
                      onClick={() => toggleType(type)}
                      className={`min-h-11 cursor-pointer rounded-[3px] border-[1.5px] border-ink px-3 font-label text-label font-bold md:min-h-9 ${types.includes(type) ? "bg-green" : "bg-paper"}`}
                    >
                      {types.includes(type) && <span aria-hidden="true">✓ </span>}
                      {type.toUpperCase()}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="mt-[25px] flex justify-end md:mt-5">
                <button
                  type="submit"
                  disabled={loading}
                  aria-busy={loading}
                  className="min-h-11 w-full cursor-pointer rounded-[3px] border-[1.5px] border-ink bg-ink px-5 font-label text-action leading-[normal] font-bold text-white disabled:cursor-wait disabled:opacity-70 md:min-h-[43px] md:w-auto"
                >
                  {loading ? "READING YOUR BRIEF…" : "PREVIEW DIRECTIONS"}{" "}
                  <span aria-hidden="true" className="ml-[10px]">
                    ↗
                  </span>
                </button>
              </div>
            </form>
            <p
              role="status"
              className="flex items-center gap-3 text-[14px] leading-[1.4] not-empty:mt-3"
            >
              {notice || (loading ? "Reading your brief. This takes a few seconds." : "")}
            </p>
            {status.kind === "error" && (
              <div
                role="alert"
                className="mt-3 flex items-start gap-3 rounded-[5px] border-[1.5px] border-ink bg-pink/20 px-[13px] py-[11px] text-[14px] leading-[1.4]"
              >
                <div>
                  <p>{status.message}</p>
                  <p className="mt-1">
                    Press <strong>Preview directions</strong> to try again, or{" "}
                    <Link
                      href="/create/directions"
                      className="font-bold underline underline-offset-2"
                    >
                      see the sample directions
                    </Link>
                    .
                  </p>
                </div>
              </div>
            )}
          </section>

          <div className="grid gap-10">
            <LiveMood brief={brief} />
            <aside
              aria-labelledby="next-title"
              className="relative rounded-lg border-[1.5px] border-ink bg-ink px-[22px] pt-8 pb-6 text-white md:px-[26px]"
            >
              <span
                className={`${sticker} absolute -top-[15px] left-[22px] inline-block -rotate-3 bg-pink text-label md:-top-5 md:left-[26px]`}
              >
                WHAT HAPPENS NEXT
              </span>
              <h2
                id="next-title"
                className="text-[28px] leading-[1.1] font-extrabold md:text-[34px]"
              >
                FROM BLUR TO{" "}
                <span className="relative inline-block text-yellow">
                  BOARD
                  <DoodleSquiggle className="absolute -bottom-2 left-0 h-3 w-full text-yellow" />
                </span>
              </h2>
              <ol className="mt-6 grid gap-5">
                {steps.map((step, index) => (
                  <li key={step.title} className="grid grid-cols-[36px_1fr] items-start gap-3">
                    <span
                      aria-hidden="true"
                      className={`grid size-9 place-items-center rounded-full border-[1.5px] border-white font-label text-label font-bold text-ink ${step.color}`}
                    >
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-[17px] font-bold">{step.title}</h3>
                      <p className="mt-1 text-[14px] leading-[1.45] text-paper">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
