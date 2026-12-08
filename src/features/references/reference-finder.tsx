"use client";

import { useRef, useState, type FormEvent } from "react";
import { MoodSticker } from "@/components/brand/mood-sticker";
import {
  REFERENCE_QUERY_MAX_LENGTH,
  referenceResultsSchema,
  type Reference,
} from "./reference-schema";
import { ReferenceCredit } from "./reference-credit";

type Props = {
  /** Search ideas from the direction, shown as one-tap chips. */
  suggestions: string[];
  /** Ids of references already on the board. */
  pinned: Set<string>;
  boardFull: boolean;
  onAdd: (reference: Reference) => void;
};

type Status =
  | { kind: "idle" }
  | { kind: "loading"; more: boolean }
  | { kind: "error"; message: string }
  | { kind: "done" };

const chip =
  "min-h-11 cursor-pointer rounded-[3px] border-[1.5px] border-ink bg-cream px-3 font-label text-[11px] leading-[normal] font-bold motion-safe:hover:animate-wiggle md:min-h-9";

/** Searches real photos on Unsplash and lets the designer pin them to the board. */
export function ReferenceFinder({ suggestions, pinned, boardFull, onAdd }: Props) {
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState("");
  const [results, setResults] = useState<Reference[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  // Only the newest search may update the results, even if an older one answers later.
  const latest = useRef(0);

  async function search(term: string, nextPage = 1) {
    const text = term.trim();
    if (!text) {
      setStatus({ kind: "error", message: "Type something to search for." });
      return;
    }
    const ticket = ++latest.current;
    setStatus({ kind: "loading", more: nextPage > 1 });
    let message = "We couldn’t reach Unsplash just now. Please try again in a moment.";
    try {
      const params = new URLSearchParams({ query: text, page: String(nextPage) });
      const response = await fetch(`/api/references?${params}`);
      const json: unknown = await response.json().catch(() => null);
      if (ticket !== latest.current) return;
      const parsed = referenceResultsSchema.safeParse(json);
      if (response.ok && parsed.success) {
        setResults((old) =>
          nextPage === 1 ? parsed.data.results : [...old, ...parsed.data.results],
        );
        setHasMore(parsed.data.hasMore);
        setPage(nextPage);
        setSearched(text);
        setStatus({ kind: "done" });
        return;
      }
      if (json && typeof json === "object" && "error" in json && typeof json.error === "string") {
        message = json.error;
      }
    } catch {
      if (ticket !== latest.current) return;
      message = "You seem to be offline. Check your connection and try again.";
    }
    setStatus({ kind: "error", message });
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    search(query);
  }

  const loading = status.kind === "loading";

  return (
    <div>
      <form onSubmit={submit} role="search" className="flex gap-2">
        <label htmlFor="reference-query" className="sr-only">
          Search Unsplash photos
        </label>
        <input
          id="reference-query"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          maxLength={REFERENCE_QUERY_MAX_LENGTH}
          placeholder="Search photos, e.g. neon sign"
          className="min-h-11 min-w-0 flex-1 rounded-[5px] border-[1.5px] border-ink bg-cream px-3 text-[15px] placeholder:text-muted placeholder:opacity-100"
        />
        <button
          type="submit"
          disabled={loading}
          className="min-h-11 cursor-pointer rounded-[3px] border-[1.5px] border-ink bg-ink px-4 font-label text-[11px] leading-[normal] font-bold text-white disabled:cursor-wait disabled:bg-stone"
        >
          SEARCH
        </button>
      </form>

      {suggestions.length > 0 && (
        <div className="mt-3">
          <p className="font-label text-[10px] leading-[normal] font-bold text-stone">
            TRY THIS DIRECTION’S IDEAS
          </p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {suggestions.map((term) => (
              <li key={term}>
                <button
                  type="button"
                  className={chip}
                  disabled={loading}
                  onClick={() => {
                    setQuery(term);
                    search(term);
                  }}
                >
                  {term.toUpperCase()}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {status.kind === "loading" && !status.more && (
        <p className="mt-5 flex items-center gap-3 text-[13px]">
          <MoodSticker mood="thinking" size={36} className="shrink-0 motion-safe:animate-bob" />
          Looking for photos…
        </p>
      )}
      {status.kind === "error" && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-[5px] border-[1.5px] border-ink bg-pink/20 p-3 text-[13px] leading-[1.4]"
        >
          <MoodSticker mood="hmm" size={36} className="shrink-0 motion-safe:animate-pop" />
          <p>{status.message}</p>
        </div>
      )}
      <p role="status" className="sr-only">
        {status.kind === "done" &&
          (results.length
            ? `${results.length} photos for ${searched}.`
            : `No photos for ${searched}.`)}
      </p>

      {status.kind === "done" && results.length === 0 && (
        <p className="mt-5 text-[14px]">
          No photos for “{searched}”. Try a shorter or simpler search.
        </p>
      )}

      {results.length > 0 && (
        <>
          <ul className="mt-5 grid grid-cols-2 gap-3" aria-label={`Photos for ${searched}`}>
            {results.map((reference) => {
              const isPinned = pinned.has(reference.id);
              return (
                <li key={reference.id} className="min-w-0">
                  <div className="relative overflow-hidden rounded-[3px] border-[1.5px] border-ink">
                    {/* Unsplash asks apps to load images straight from its own servers, sized by URL. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={reference.thumbUrl}
                      alt={reference.description}
                      width={reference.width}
                      height={reference.height}
                      loading="lazy"
                      style={{ backgroundColor: reference.color }}
                      className="block aspect-[4/3] h-auto w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => onAdd(reference)}
                      disabled={isPinned || boardFull}
                      aria-label={
                        isPinned ? "On your board" : `Add to board: ${reference.description}`
                      }
                      title={boardFull && !isPinned ? "Your board is full" : undefined}
                      className="absolute right-2 bottom-2 min-h-11 min-w-11 cursor-pointer rounded-[3px] border-[1.5px] border-ink bg-yellow px-2 font-label text-[11px] font-bold disabled:cursor-default disabled:bg-white motion-safe:active:scale-95"
                    >
                      {isPinned ? "✓" : "+ ADD"}
                    </button>
                  </div>
                  <ReferenceCredit reference={reference} className="mt-1" />
                </li>
              );
            })}
          </ul>
          {hasMore && (
            <button
              type="button"
              onClick={() => search(searched, page + 1)}
              disabled={loading}
              className="mt-4 min-h-11 w-full cursor-pointer rounded-[3px] border-[1.5px] border-ink bg-white font-label text-[11px] font-bold disabled:cursor-wait disabled:opacity-60"
            >
              {loading ? "LOADING…" : "MORE PHOTOS"}
            </button>
          )}
        </>
      )}
    </div>
  );
}
