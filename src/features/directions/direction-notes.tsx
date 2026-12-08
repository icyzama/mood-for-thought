"use client";

import Link from "next/link";
import { DoodleSparkle } from "@/components/brand/doodles";
import { MoodSticker } from "@/components/brand/mood-sticker";
import { useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";

function subscribeToStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function readNote(key: string) {
  try {
    return window.sessionStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}

type Props = {
  directionId: string;
  guidance: string;
  /** Panel and label classes shared with the moodboard panel beside it. */
  panelClassName: string;
  labelClassName: string;
  /** Replaces the local note form, e.g. with AI refinement for generated directions. */
  refine?: ReactNode;
  /** Where the moodboard for this direction lives, if it has one. */
  moodboardHref?: string;
};

const mono = "font-label text-label leading-[normal] font-bold";

export function DirectionNotes({
  directionId,
  guidance,
  panelClassName,
  labelClassName,
  refine,
  moodboardHref,
}: Props) {
  const storageKey = `mood-for-thought:refinement:${directionId}`;
  const savedNote = useSyncExternalStore(
    subscribeToStorage,
    () => readNote(storageKey),
    () => "",
  );
  const [draft, setDraft] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [status, setStatus] = useState("");
  const note = draft ?? savedNote;

  function saveNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      window.sessionStorage.setItem(storageKey, note.trim());
      setStatus(note.trim() ? "Note saved for this tab." : "Note cleared.");
    } catch {
      setStatus("This browser couldn’t save your note.");
    }
  }

  return (
    <section
      aria-labelledby="design-notes-heading"
      className={`${panelClassName} p-0 md:px-[23px] md:pt-[27px] md:pb-6`}
    >
      <h2 id="design-notes-heading" className={labelClassName}>
        DESIGN NOTES
      </h2>
      {/* The Mood Sticker cheering on the notes from the bottom corner, desktop only. */}
      <span aria-hidden="true" className="absolute right-5 -bottom-7 max-md:hidden">
        <MoodSticker mood="wink" size={52} blink className="rotate-6 motion-safe:animate-pop" />
        <DoodleSparkle className="absolute -top-4 -right-4 size-7 text-ink" />
      </span>
      {/* On mobile the notes start collapsed behind this toggle. */}
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls="design-notes-content"
        onClick={() => setExpanded(!expanded)}
        className="grid min-h-[76px] w-full cursor-pointer gap-[7px] px-[18px] py-[14px] text-left font-heading text-[18px] leading-[normal] font-bold md:hidden"
      >
        <span className={mono}>MAKE IT YOURS</span>
        <span>
          Refine this direction <span aria-hidden="true">↗</span>
        </span>
      </button>
      <div
        id="design-notes-content"
        className={`max-md:border-t max-md:border-ink max-md:p-[18px] ${expanded ? "" : "max-md:hidden"}`}
      >
        <h3 className="font-heading text-[26px] leading-[1.2] font-bold">Why this works</h3>
        <p className="mt-[13px] text-[14px] leading-[1.35]">{guidance}</p>
        {refine ?? (
          <form onSubmit={saveNote} className="mt-6 border-t border-dashed border-ink/40 pt-5">
            <label htmlFor="refinement-note" className={mono}>
              MAKE IT YOURS
            </label>
            <textarea
              id="refinement-note"
              value={note}
              onChange={(event) => {
                setDraft(event.target.value);
                setStatus("");
              }}
              placeholder="Make it a little bolder, but keep the warmth."
              aria-describedby="refinement-note-help"
              maxLength={1000}
              className="mt-[14px] block h-[100px] w-full resize-y rounded-[5px] border-[1.5px] border-ink bg-cream px-[13px] py-3 text-[15px] leading-[1.45] placeholder:text-muted placeholder:opacity-100"
            />
            <button
              type="submit"
              className="mt-[14px] min-h-[43px] w-full cursor-pointer rounded-[3px] border-[1.5px] border-ink bg-ink px-5 font-label text-action leading-[normal] font-bold text-white"
            >
              SAVE REFINEMENT NOTE{" "}
              <span aria-hidden="true" className="ml-[10px]">
                ↗
              </span>
            </button>
            <p id="refinement-note-help" className="mt-2 text-[13px] leading-[1.4] text-stone">
              Notes stay in this tab. Start your own brief to refine directions with AI.
            </p>
            <p role="status" className="text-[13px] leading-[1.4] text-stone not-empty:mt-2">
              {status}
            </p>
          </form>
        )}
        {moodboardHref ? (
          <Link
            href={moodboardHref}
            className="mt-[18px] flex min-h-16 items-center justify-between gap-3 rounded-[3px] border-[1.5px] border-ink bg-yellow p-[13px] font-label text-label leading-[1.35] font-bold motion-safe:transition-[translate,box-shadow] motion-safe:hover:-translate-y-[2px] motion-safe:hover:shadow-[3px_3px_0_var(--color-ink)]"
          >
            NEXT: FIND REAL PHOTOS &amp; BUILD THE MOODBOARD
            <span aria-hidden="true">↗</span>
          </Link>
        ) : (
          <p className="mt-[18px] min-h-16 rounded-[3px] border border-ink bg-paper p-[13px] text-[15px] leading-[1.4]">
            Start your own brief to build a moodboard of real photos.
          </p>
        )}
      </div>
    </section>
  );
}
