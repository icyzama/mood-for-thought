"use client";

import { useSyncExternalStore } from "react";
import { z } from "zod";
import {
  briefDraftSchema,
  emptyBrief,
  structuredBriefSchema,
  type BriefDraft,
  type StructuredBrief,
} from "@/features/briefs/brief-schema";
import { directionSchema, generatedDirectionIds } from "@/features/directions/direction-schema";

/*
 * Everything a guest has made lives in this browser's localStorage, under one
 * key, until they sign in and save. There are no database rows for guests.
 *
 * `version` lets a future release change the shape safely: stored data with an
 * unknown version (or that fails validation) is discarded instead of crashing.
 */

const STORAGE_KEY = "mood-for-thought:guest";
export const GUEST_STATE_VERSION = 1;

const guestStateSchema = z.object({
  version: z.literal(GUEST_STATE_VERSION),
  draft: briefDraftSchema,
  /** The AI-structured brief, plus the exact draft it was made from. */
  structured: z.object({ source: briefDraftSchema, brief: structuredBriefSchema }).nullable(),
  /**
   * The three AI directions, plus the structured brief they were made for.
   * Added after version 1 shipped; the default keeps older stored data valid.
   */
  directions: z
    .object({
      source: structuredBriefSchema,
      items: z.array(directionSchema).length(generatedDirectionIds.length),
    })
    .nullable()
    .default(null),
});
export type GuestState = z.infer<typeof guestStateSchema>;

export const emptyGuestState: GuestState = {
  version: GUEST_STATE_VERSION,
  draft: emptyBrief,
  structured: null,
  directions: null,
};

// Cache the parsed value so React gets the same object until storage changes.
let cachedRaw: string | null = null;
let cachedState = emptyGuestState;
let storageWorks = true;
const listeners = new Set<() => void>();

function parse(raw: string | null): GuestState {
  if (!raw) return emptyGuestState;
  try {
    const result = guestStateSchema.safeParse(JSON.parse(raw));
    return result.success ? result.data : emptyGuestState;
  } catch {
    return emptyGuestState;
  }
}

function read(): GuestState {
  if (!storageWorks) return cachedState;
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    storageWorks = false;
    return cachedState;
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedState = parse(raw);
  }
  return cachedState;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Keep tabs in sync: another tab writing the key fires a "storage" event here.
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Updates the guest state. If storage is unavailable it is kept in memory for this visit. */
export function updateGuestState(update: (state: GuestState) => GuestState) {
  const next = update(read());
  const raw = JSON.stringify(next);
  try {
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    storageWorks = false;
  }
  cachedRaw = raw;
  cachedState = next;
  listeners.forEach((listener) => listener());
}

/** The guest state. The server, and the first render in the browser, see an empty state. */
export function useGuestState(): GuestState {
  return useSyncExternalStore(subscribe, read, () => emptyGuestState);
}

/** The structured brief, but only if it still matches the current draft. */
export function currentStructuredBrief(state: GuestState) {
  const { structured, draft } = state;
  if (!structured) return null;
  return sameDraft(structured.source, draft) ? structured.brief : null;
}

/** The generated directions, but only if they were made for the current structured brief. */
export function currentDirections(state: GuestState) {
  const brief = currentStructuredBrief(state);
  if (!brief || !state.directions) return null;
  return sameStructuredBrief(state.directions.source, brief) ? state.directions.items : null;
}

export function sameStructuredBrief(a: StructuredBrief, b: StructuredBrief) {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function sameDraft(a: BriefDraft, b: BriefDraft) {
  return a.brief.trim() === b.brief.trim() && a.types.join() === b.types.join();
}
