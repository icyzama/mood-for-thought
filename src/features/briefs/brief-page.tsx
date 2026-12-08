"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { SiteFooter } from "@/components/ui/site-footer";
import { MoodSticker } from "@/components/brand/mood-sticker";
import { SiteHeader } from "@/components/ui/site-header";
import {
  currentStructuredBrief,
  updateGuestState,
  useGuestState,
} from "@/features/guest/guest-store";
import { postJson } from "@/lib/post-json";
import { z } from "zod";
import { projectTypes, useBriefDraft, type ProjectType } from "./brief-draft";
import { BRIEF_MAX_LENGTH, structuredBriefSchema } from "./brief-schema";

/** The character counter appears once the brief gets this close to the limit. */
const COUNTER_FROM = BRIEF_MAX_LENGTH - 500;
import { NewBriefButton } from "./new-brief-button";

type Status = { kind: "idle" } | { kind: "loading" } | { kind: "error"; message: string };

const structureResponseSchema = z.object({ brief: structuredBriefSchema });

const sticker =
  "rounded-[3px] border-[1.5px] border-ink px-[10px] py-[6px] font-label leading-[1.2] font-bold text-ink motion-safe:hover:animate-wiggle";

export function BriefPage() {
  const router = useRouter();
  const { draft, setDraft } = useBriefDraft();
  const { brief, types } = draft;
  const guestState = useGuestState();
  const [notice, setNotice] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const loading = status.kind === "loading";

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
      <main className="m-auto max-w-[1440px] px-5 pt-8 pb-[25px] md:px-[5.2%] md:py-[42px]">
        <section aria-labelledby="hero-title" className="relative">
          <span
            className={`${sticker} inline-block min-w-[135px] rotate-3 bg-green text-center text-[10px]`}
          >
            START HERE
          </span>
          <h1
            id="hero-title"
            className="mt-6 text-[clamp(34px,11vw,46px)] leading-[1.2] font-extrabold tracking-[-0.035em] md:text-[clamp(48px,4.86vw,70px)] md:leading-[1.3]"
          >
            <span className="max-md:hidden">EVERY BIG IDEA</span>
            <span className="md:hidden">BIG IDEAS</span>
            <br />
            <span className="-ml-[.08em] highlight-sweep max-md:mt-[5px] max-md:inline-block max-md:px-[3px] md:px-[.08em]">
              <span className="max-md:hidden">STARTS MESSY.</span>
              <span className="md:hidden">START MESSY.</span>
            </span>
          </h1>
          <span
            className={`${sticker} absolute top-[155px] left-[55%] inline-block -rotate-3 bg-pink text-[10px] max-md:hidden`}
          >
            NO PERFECT PROMPT NEEDED
          </span>
          <p className="mt-2 max-w-[740px] text-[18px] leading-[1.45] max-md:hidden">
            Drop your rough idea. We’ll find its feeling, shape a direction, and gather the right
            references.
          </p>
          <p className="mt-[17px] text-[14px] leading-[1.45] md:hidden">
            Tell us what you’re making. A sentence or a brain dump both work.
          </p>
          <div
            aria-hidden="true"
            className="absolute top-[34px] right-[5%] h-[90px] w-[110px] max-md:hidden *:absolute *:rounded-full *:border-[1.5px] *:border-ink"
          >
            <i className="top-0 left-[32px] size-[42px] bg-pink" />
            <i className="top-[28px] left-[69px] size-[28px] bg-green" />
            <i className="top-[47px] left-0 size-[22px] bg-yellow" />
          </div>
        </section>

        <div className="mt-[47px] md:mt-[68px] md:grid md:grid-cols-[minmax(0,811fr)_minmax(0,435fr)] md:items-stretch md:gap-[39px]">
          <section
            aria-labelledby="brief-title"
            className="relative min-h-[429px] rounded-lg border-[1.5px] border-ink bg-white px-[19px] pt-[25px] pb-3 md:min-h-[376px] md:px-[34px] md:pt-7 md:pb-[14px]"
          >
            <span
              className={`${sticker} absolute -top-[15px] left-[18px] inline-block min-w-[135px] rotate-2 bg-pink text-[10px] md:-top-5 md:left-[26px] md:min-w-0 md:bg-yellow`}
            >
              <span className="max-md:hidden">YOUR CREATIVE BRIEF</span>
              <span className="md:hidden">YOUR BRIEF</span>
            </span>
            <h2
              id="brief-title"
              className="text-[23px] font-bold tracking-[-0.025em] md:text-[29px]"
            >
              <span className="max-md:hidden">Tell us what you’re making</span>
              <span className="md:hidden">What’s the idea?</span>
            </h2>
            <p className="mt-[7px] text-[13px] text-muted md:mt-1 md:text-[14px]">
              <span className="max-md:hidden">A sentence or a brain dump both work.</span>
              <span className="md:hidden">No perfect prompt needed.</span>
            </p>
            <form onSubmit={previewDirections}>
              <label className="sr-only" htmlFor="brief">
                Describe your creative idea
              </label>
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
                placeholder="I’m building a warm, modern brand for a neighborhood bakery. I want it to feel welcoming and handmade, but not too rustic."
                className="mt-6 block h-[173px] w-full resize-y rounded-[5px] border-[1.5px] border-ink bg-cream p-[13px] text-[16px] leading-[1.45] placeholder:text-muted placeholder:opacity-100 md:mt-[25px] md:h-[135px] md:px-[18px] md:py-[17px] md:text-[17px]"
              />
              {brief.length >= COUNTER_FROM && (
                <p
                  id="brief-count"
                  className={`mt-1 text-right font-label text-[10px] font-bold ${brief.length >= BRIEF_MAX_LENGTH ? "text-ink" : "text-stone"}`}
                >
                  {brief.length.toLocaleString("en")} / {BRIEF_MAX_LENGTH.toLocaleString("en")}
                  {brief.length >= BRIEF_MAX_LENGTH && " · THAT’S THE LIMIT"}
                </p>
              )}
              <fieldset className="mt-4 md:flex md:items-center md:gap-5">
                <legend className="mb-[7px] block font-label text-[9px] leading-[normal] font-bold md:float-left md:mr-5 md:mb-0 md:py-[7px] md:text-[10px]">
                  TYPE OF PROJECT
                </legend>
                <div className="flex flex-wrap gap-3">
                  {projectTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      aria-pressed={types.includes(type)}
                      onClick={() => toggleType(type)}
                      className={`min-h-11 min-w-[110px] cursor-pointer rounded-[3px] border-[1.5px] border-ink px-[10px] py-[6px] text-left font-label text-[9px] leading-[normal] font-bold md:min-h-0 md:min-w-[112px] md:text-[10px] ${types.includes(type) ? "bg-green" : "bg-paper"}`}
                    >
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
                  className="min-h-11 w-full cursor-pointer rounded-[3px] border-[1.5px] border-ink bg-ink px-5 font-label text-[12px] leading-[normal] font-bold text-white disabled:cursor-wait disabled:opacity-70 md:min-h-[43px] md:w-auto"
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
              {/* While the AI works, the sticker switches to its thinking mood. */}
              {loading && !notice && (
                <MoodSticker
                  mood="thinking"
                  size={40}
                  className="shrink-0 motion-safe:animate-bob"
                />
              )}
              {notice || (loading ? "Reading your brief. This takes a few seconds." : "")}
            </p>
            {status.kind === "error" && (
              <div
                role="alert"
                className="mt-3 flex items-start gap-3 rounded-[5px] border-[1.5px] border-ink bg-pink/20 px-[13px] py-[11px] text-[14px] leading-[1.4]"
              >
                <MoodSticker mood="hmm" size={40} className="shrink-0 motion-safe:animate-pop" />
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

          <aside
            aria-labelledby="preview-title"
            className="relative hidden min-h-[376px] flex-col rounded-lg border-[1.5px] border-ink bg-ink px-[26px] pt-7 pb-[26px] text-white md:flex"
          >
            <span
              className={`${sticker} absolute -top-5 left-[26px] inline-block -rotate-3 bg-pink text-[10px]`}
            >
              A LITTLE PREVIEW
            </span>
            <h2 id="preview-title" className="text-[38px] leading-[1.1] font-extrabold">
              THE CREATIVE
              <br />
              <strong className="text-[51px] text-yellow">SPARK</strong>
            </h2>
            <p className="mt-[18px] max-w-[312px] text-[15px] leading-[1.45]">
              Your brief becomes multiple ways forward. Pick one, remix it, make it yours.
            </p>
            <div
              aria-hidden="true"
              className="mt-auto flex gap-[11px] pt-10 *:h-[70px] *:rounded-[5px]"
            >
              <i className="flex-1 bg-green" />
              <i className="flex-1 bg-yellow" />
              <i className="flex-1 bg-pink" />
              <i className="flex-[.625] bg-blue" />
            </div>
            <span className="mt-5 font-label text-[10px] leading-[normal] font-bold">
              01 &nbsp;/&nbsp; IDEA TO DIRECTION
            </span>
          </aside>
        </div>
        <p className="mt-[35px] font-label text-[10px] leading-[normal] font-bold text-muted max-md:hidden">
          A CREATIVE SIDEKICK FOR WHEN THE BRIEF IS STILL A BLUR.
        </p>
        <span
          className={`${sticker} mx-auto mt-5 block w-[199px] -rotate-2 bg-yellow text-[9px] md:hidden`}
        >
          IDEA TO DIRECTION &nbsp;/&nbsp; 01
        </span>
      </main>
      <SiteFooter />
    </div>
  );
}
