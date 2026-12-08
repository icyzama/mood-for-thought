"use client";

import { useState, type FormEvent } from "react";
import { z } from "zod";
import { MoodSticker } from "@/components/brand/mood-sticker";
import {
  addRevision,
  currentDirections,
  currentStructuredBrief,
  directionHistory,
  showVersion,
  useGuestState,
} from "@/features/guest/guest-store";
import { postJson } from "@/lib/post-json";
import { directionSchema, REFINE_FEEDBACK_MAX_LENGTH } from "./direction-schema";

const responseSchema = z.object({ direction: directionSchema });

const mono = "font-label text-label leading-[normal] font-bold";
const smallButton =
  "inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[3px] border-[1.5px] border-ink bg-white px-3 font-label text-label leading-[normal] font-bold disabled:cursor-not-allowed disabled:opacity-40 md:min-h-9 md:min-w-9";

type Status = { kind: "idle" } | { kind: "loading" } | { kind: "error"; message: string };

/**
 * Lets the visitor describe a change, or pick another direction to mix in, and
 * asks the AI for a new version of the direction. Every version is kept in this
 * browser, so they can step back.
 */
export function RefineForm({ directionId }: { directionId: string }) {
  const state = useGuestState();
  const history = directionHistory(state, directionId);
  const brief = currentStructuredBrief(state);
  const [feedback, setFeedback] = useState("");
  const [mixId, setMixId] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [announcement, setAnnouncement] = useState("");

  if (!history || !brief) return null;
  const { versions, current } = history;
  const loading = status.kind === "loading";
  const askedFor = history.feedback[current];
  const others = (currentDirections(state) ?? []).filter(({ id }) => id !== directionId);
  const mixWith = others.find(({ id }) => id === mixId);

  async function refine(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading || !history || !brief) return;
    const note = feedback.trim();
    if (!note && !mixWith) {
      setStatus({
        kind: "error",
        message: "Describe what you’d like to change, or pick a direction to mix in.",
      });
      return;
    }
    // A mix needs no note; the AI gets a default request and the version is labelled.
    const request = note || "Blend the two directions.";
    const label = mixWith ? `Mixed with ${mixWith.title}${note ? `: ${note}` : ""}` : note;
    setStatus({ kind: "loading" });
    setAnnouncement("");
    const result = await postJson(
      "/api/directions/refine",
      { brief, direction: versions[current], feedback: request, mixWith },
      responseSchema,
      "Something went wrong refining this direction. Please try again.",
    );
    if ("error" in result) {
      setStatus({ kind: "error", message: result.error });
      return;
    }
    addRevision(brief, directionId, result.data.direction, label);
    setFeedback("");
    setMixId(null);
    setStatus({ kind: "idle" });
    setAnnouncement(mixWith ? "Your mix is ready." : "Your refined version is ready.");
  }

  function step(to: number) {
    showVersion(directionId, to);
    setAnnouncement(to === 0 ? "Showing the original." : `Showing version ${to + 1}.`);
  }

  return (
    <div className="mt-6 border-t border-dashed border-ink/40 pt-5">
      {versions.length > 1 && (
        <div className="mb-5 rounded-[5px] border-[1.5px] border-ink bg-paper p-3">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => step(current - 1)}
              disabled={current === 0 || loading}
              aria-label="Previous version"
              className={smallButton}
            >
              ←
            </button>
            <p className={`${mono} text-center`}>
              {current === 0 ? "ORIGINAL · 1" : `VERSION ${current + 1}`} OF {versions.length}
            </p>
            <button
              type="button"
              onClick={() => step(current + 1)}
              disabled={current === versions.length - 1 || loading}
              aria-label="Next version"
              className={smallButton}
            >
              →
            </button>
          </div>
          {askedFor && (
            <p className="mt-2 text-[13px] leading-[1.4] text-stone">
              You asked: <q className="text-ink">{askedFor}</q>
            </p>
          )}
        </div>
      )}
      <form onSubmit={refine} noValidate>
        {others.length > 0 && (
          <fieldset className="mb-5">
            <legend className={mono}>MIX WITH</legend>
            <div className="mt-[10px] grid gap-2">
              {others.map((other) => {
                const picked = other.id === mixId;
                return (
                  <button
                    key={other.id}
                    type="button"
                    aria-pressed={picked}
                    disabled={loading}
                    onClick={() => {
                      setMixId(picked ? null : other.id);
                      if (status.kind === "error") setStatus({ kind: "idle" });
                    }}
                    className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-[5px] border-[1.5px] border-ink px-3 py-2 text-left text-[14px] leading-tight font-bold disabled:cursor-not-allowed disabled:opacity-60 ${picked ? "bg-yellow" : "bg-cream motion-safe:hover:-translate-y-[1px] motion-safe:transition-transform"}`}
                  >
                    <span aria-hidden="true" className="flex shrink-0">
                      {other.palette.slice(0, 4).map(({ hex }, index) => (
                        <i
                          key={index}
                          style={{ backgroundColor: hex }}
                          className="-ml-1 size-4 rounded-full border-[1.5px] border-ink first:ml-0"
                        />
                      ))}
                    </span>
                    <span className="flex-1">{other.title}</span>
                    <span aria-hidden="true" className={mono}>
                      {picked ? "✓ MIXING" : "+ MIX"}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        )}
        <label htmlFor="refine-feedback" className={mono}>
          {mixWith ? "ANYTHING ELSE? (OPTIONAL)" : "MAKE IT YOURS"}
        </label>
        <textarea
          id="refine-feedback"
          value={feedback}
          onChange={(event) => {
            setFeedback(event.target.value);
            if (status.kind === "error") setStatus({ kind: "idle" });
          }}
          placeholder={
            mixWith
              ? `Keep my palette, borrow the type from ${mixWith.title}.`
              : "Make it a little bolder, but keep the warmth."
          }
          aria-describedby="refine-feedback-help"
          aria-invalid={status.kind === "error" || undefined}
          maxLength={REFINE_FEEDBACK_MAX_LENGTH}
          disabled={loading}
          className="mt-[14px] block h-[100px] w-full resize-y rounded-[5px] border-[1.5px] border-ink bg-cream px-[13px] py-3 text-[15px] leading-[1.45] placeholder:text-muted placeholder:opacity-100 disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={loading}
          className="mt-[14px] min-h-[43px] w-full cursor-pointer rounded-[3px] border-[1.5px] border-ink bg-ink px-5 font-label text-action leading-[normal] font-bold text-white disabled:cursor-wait disabled:bg-stone"
        >
          {loading
            ? mixWith
              ? "MIXING…"
              : "REFINING…"
            : mixWith
              ? "MIX WITH AI"
              : "REFINE WITH AI"}{" "}
          <span aria-hidden="true" className="ml-[10px]">
            ↗
          </span>
        </button>
        <p id="refine-feedback-help" className="mt-2 text-[13px] leading-[1.4] text-stone">
          The AI makes a new version. Your earlier versions stay here, in this browser.
        </p>
      </form>
      {loading && (
        <p className="mt-3 flex items-center gap-3 text-[13px] leading-[1.4]">
          <MoodSticker mood="thinking" size={36} className="shrink-0 motion-safe:animate-bob" />
          {mixWith ? "Mixing your directions." : "Refining your direction."} This can take up to a
          minute.
        </p>
      )}
      {status.kind === "error" && (
        <div
          role="alert"
          className="mt-3 flex items-start gap-3 rounded-[5px] border-[1.5px] border-ink bg-pink/20 p-3 text-[13px] leading-[1.4]"
        >
          <MoodSticker mood="hmm" size={36} className="shrink-0 motion-safe:animate-pop" />
          <p>{status.message}</p>
        </div>
      )}
      <p role="status" className="sr-only">
        {loading
          ? mixWith
            ? "Mixing your directions."
            : "Refining your direction."
          : announcement}
      </p>
    </div>
  );
}
