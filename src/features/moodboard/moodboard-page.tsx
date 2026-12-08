"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { MoodSticker } from "@/components/brand/mood-sticker";
import { SiteFooter } from "@/components/ui/site-footer";
import { SiteHeader } from "@/components/ui/site-header";
import { NewBriefButton } from "@/features/briefs/new-brief-button";
import { sticker, themes } from "@/features/directions/styles";
import {
  boardActions,
  boardItems,
  currentDirections,
  currentStructuredBrief,
  useGuestState,
} from "@/features/guest/guest-store";
import { ReferenceFinder } from "@/features/references/reference-finder";
import type { Reference } from "@/features/references/reference-schema";
import { useHydrated } from "@/lib/use-hydrated";
import { MAX_BOARD_ITEMS, type BoardItem } from "./board-schema";
import { BoardTile } from "./board-tile";

const panel = "relative min-w-0 rounded-[7px] border-[1.5px] border-ink bg-white";
const panelLabel = `${sticker} absolute -top-4 left-5 min-w-[141px] text-[9px]`;
const darkButton =
  "inline-flex min-h-11 items-center rounded-[3px] border-[1.5px] border-ink bg-ink px-5 font-label text-[12px] leading-[normal] font-bold text-white";

/** Lets Unsplash know a photo was used. Fire and forget: the board doesn't depend on it. */
function reportUse(reference: Reference) {
  fetch("/api/references/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id: reference.id }),
    keepalive: true,
  }).catch(() => {});
}

/**
 * The moodboard for one of the visitor's generated directions: real photos
 * from Unsplash, pinned, noted and arranged. Everything stays in this browser.
 */
export function MoodboardPage({ directionId }: { directionId: string }) {
  const hydrated = useHydrated();
  const state = useGuestState();
  const directions = currentDirections(state);
  const brief = currentStructuredBrief(state);
  const direction = directions?.find(({ id }) => id === directionId);
  const items = boardItems(state, directionId);
  const backLink = { href: `/create/directions/${directionId}`, label: "BACK TO DIRECTION" };

  // Moving or removing a tile re-renders the board, which drops keyboard focus.
  // Remember where focus should go, then put it there once the board has updated.
  const pendingFocus = useRef<{ referenceId: string; control: string } | "search" | null>(null);
  const [announcement, setAnnouncement] = useState("");
  useEffect(() => {
    const target = pendingFocus.current;
    if (!target) return;
    pendingFocus.current = null;
    if (target === "search") {
      document.getElementById("reference-query")?.focus();
      return;
    }
    const tile = document.querySelector(`[data-reference-id="${CSS.escape(target.referenceId)}"]`);
    const button = tile?.querySelector<HTMLButtonElement>(`[data-control="${target.control}"]`);
    (button && !button.disabled
      ? button
      : tile?.querySelector<HTMLElement>("button:not(:disabled)")
    )?.focus();
  }, [items]);

  if (!direction || !items || !brief) {
    return (
      <Shell link={backLink}>
        {hydrated ? (
          <>
            <h1 className="text-[clamp(32px,9vw,43px)] leading-[1.2] font-extrabold tracking-[-0.035em] md:text-[clamp(42px,4.45vw,64px)]">
              THIS BOARD ISN’T HERE.
            </h1>
            <p className="mt-3 max-w-[560px] text-[14px] leading-[1.4] md:text-[17px]">
              Moodboards belong to directions made from your own brief, and they’re kept in this
              browser only.
            </p>
            <Link href="/create" className={`${darkButton} mt-6`}>
              START YOUR BRIEF{" "}
              <span aria-hidden="true" className="ml-[10px]">
                ↗
              </span>
            </Link>
          </>
        ) : (
          <p role="status" className="text-[14px] md:text-[17px]">
            Loading your board…
          </p>
        )}
      </Shell>
    );
  }

  const pinned = new Set(items.map((item) => item.reference.id));
  const full = items.length >= MAX_BOARD_ITEMS;

  function add(reference: Reference) {
    if (!brief || !items) return;
    boardActions.add(brief, directionId, reference);
    reportUse(reference);
    setAnnouncement(`Added to your board. ${items.length + 1} of ${MAX_BOARD_ITEMS} photos.`);
  }

  function move(item: BoardItem, index: number, by: -1 | 1) {
    if (!brief || !items) return;
    boardActions.move(brief, directionId, item.reference.id, by);
    const position = index + by + 1;
    // Keep focus on the same arrow, unless the tile reached the end and that arrow is now disabled.
    const atEnd = by < 0 ? position === 1 : position === items.length;
    const control = by < 0 !== atEnd ? "earlier" : "later";
    pendingFocus.current = { referenceId: item.reference.id, control };
    setAnnouncement(`Moved to position ${position} of ${items.length}.`);
  }

  function remove(item: BoardItem, index: number) {
    if (!brief || !items) return;
    boardActions.remove(brief, directionId, item.reference.id);
    const next = items[index + 1] ?? items[index - 1];
    pendingFocus.current = next ? { referenceId: next.reference.id, control: "remove" } : "search";
    const left = items.length - 1;
    setAnnouncement(`Removed from your board. ${left} ${left === 1 ? "photo" : "photos"} left.`);
  }

  return (
    <Shell link={backLink} className={themes[direction.theme]}>
      <span className={`${sticker} rotate-2 bg-green text-[9px] md:text-[10px]`}>
        YOUR MOODBOARD · {items.length} / {MAX_BOARD_ITEMS}
      </span>
      <h1 className="mt-[13px] text-[clamp(35px,11vw,43px)] leading-[1.2] font-extrabold tracking-[-0.035em] uppercase md:mt-4 md:text-[clamp(42px,4.45vw,64px)] md:after:mt-2 md:after:block md:after:h-[10px] md:after:w-[min(100%,422px)] md:after:bg-(--board)">
        {direction.title}
      </h1>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
        <p className="text-[14px] leading-[1.35] md:text-[17px]">
          Pin real photos that feel like this direction, then add notes and arrange them.
        </p>
        <ul className="flex gap-[6px]" aria-label="Direction palette">
          {direction.palette.map(({ name, hex }, index) => (
            <li
              key={index}
              title={`${name} ${hex.toUpperCase()}`}
              style={{ backgroundColor: hex }}
              className="size-7 rounded-full border-[1.5px] border-ink"
            >
              <span className="sr-only">
                {name}, {hex.toUpperCase()}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-[33px] grid grid-cols-1 gap-8 min-[901px]:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] min-[901px]:items-start">
        <section
          aria-labelledby="board-heading"
          className={`${panel} px-[15px] pt-[26px] pb-[15px] md:px-6 md:pt-[30px] md:pb-6`}
        >
          <h2 id="board-heading" className={`${panelLabel} rotate-2 bg-pink`}>
            THE BOARD
          </h2>
          {items.length === 0 ? (
            <div className="flex min-h-[260px] flex-col items-center justify-center gap-4 rounded-[5px] border-[1.5px] border-dashed border-ink/50 bg-(--board)/25 p-6 text-center">
              <MoodSticker mood="wink" size={72} blink className="motion-safe:animate-bob" />
              <p className="max-w-[340px] text-[15px] leading-[1.4]">
                Your board is empty. Search for photos and press <strong>+ ADD</strong> to pin them
                here.
              </p>
            </div>
          ) : (
            <ul
              className="grid grid-flow-dense auto-rows-[minmax(190px,auto)] grid-cols-2 gap-3 md:grid-cols-3 md:gap-4"
              aria-label="Pinned photos"
            >
              {items.map((item, index) => (
                <BoardTile
                  key={item.reference.id}
                  item={item}
                  position={index + 1}
                  total={items.length}
                  onMove={(by) => move(item, index, by)}
                  onEdit={(patch) =>
                    boardActions.edit(brief, directionId, item.reference.id, patch)
                  }
                  onRemove={() => remove(item, index)}
                />
              ))}
            </ul>
          )}
          <p role="status" className="sr-only">
            {announcement}
          </p>
          <p className="mt-4 text-[12px] leading-[1.4] text-stone">
            Your board is saved in this browser only. Clearing site data removes it.
          </p>
        </section>

        <section
          aria-labelledby="finder-heading"
          className={`${panel} px-[15px] pt-[26px] pb-[15px] md:px-6 md:pt-[30px] md:pb-6 min-[901px]:sticky min-[901px]:top-4`}
        >
          <h2 id="finder-heading" className={`${panelLabel} -rotate-2 bg-yellow`}>
            FIND REFERENCES
          </h2>
          {full && (
            <p className="mb-3 rounded-[3px] border border-ink bg-paper p-2 text-[13px]">
              Your board is full ({MAX_BOARD_ITEMS} photos). Remove one to add another.
            </p>
          )}
          <ReferenceFinder
            suggestions={direction.searchTerms}
            pinned={pinned}
            boardFull={full}
            onAdd={add}
          />
        </section>
      </div>
    </Shell>
  );
}

function Shell({
  link,
  className = "",
  children,
}: {
  link: { href: string; label: string };
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-ruled">
      <SiteHeader action={<NewBriefButton />} link={link} />
      <main
        className={`mx-auto max-w-[1440px] px-5 pt-7 pb-[60px] md:px-[5.2%] md:pt-[39px] ${className}`}
      >
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
