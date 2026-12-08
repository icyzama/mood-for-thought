"use client";

import { useSyncExternalStore } from "react";
import { z } from "zod";
import { boardSchema, MAX_BOARD_ITEMS, type BoardItem } from "@/features/moodboard/board-schema";
import type { Reference } from "@/features/references/reference-schema";
import {
  BRIEF_MAX_LENGTH,
  briefDraftSchema,
  emptyBrief,
  structuredBriefSchema,
  type BriefDraft,
  type StructuredBrief,
} from "@/features/briefs/brief-schema";
import {
  directionSchema,
  generatedDirectionIds,
  MAX_REVISIONS,
  revisionSchema,
  type Direction,
} from "@/features/directions/direction-schema";

/*
 * Everything a guest has made lives in this browser's localStorage, under one
 * key, until they sign in and save. There are no database rows for guests.
 *
 * `version` lets a future release change the shape safely: stored data with an
 * unknown version is discarded instead of crashing. If only some fields fail
 * validation, the valid ones are kept (see `salvage`).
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
      /**
       * Refined versions of each direction, by direction id. `current` is the
       * version on show: 0 is the original, 1 is revisions[0], and so on.
       * Stored inside `directions`, so new directions start with no history.
       */
      revisions: z
        .record(
          z.string(),
          z.object({
            versions: z.array(revisionSchema).max(MAX_REVISIONS),
            current: z.number().int().min(0),
          }),
        )
        .default({}),
      /** Each direction's moodboard, by direction id. Also starts empty for new directions. */
      boards: z.record(z.string(), boardSchema).default({}),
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
    const json: unknown = JSON.parse(raw);
    const result = guestStateSchema.safeParse(json);
    return result.success ? result.data : salvage(json);
  } catch {
    return emptyGuestState;
  }
}

/**
 * Keeps whatever parts of stored data are still valid, so one bad field (for
 * example an over-long draft) doesn't throw away the visitor's directions.
 */
function salvage(json: unknown): GuestState {
  if (!json || typeof json !== "object" || !("version" in json)) return emptyGuestState;
  if (json.version !== GUEST_STATE_VERSION) return emptyGuestState;
  const stored = json as Record<string, unknown>;
  const { shape } = guestStateSchema;
  const structured = shape.structured.safeParse(stored.structured);
  const directions = shape.directions.safeParse(stored.directions);
  // A draft that is only too long is cut to the limit rather than lost.
  const rawDraft = stored.draft as { brief?: unknown } | undefined;
  const draft =
    typeof rawDraft?.brief === "string"
      ? shape.draft.safeParse({
          ...rawDraft,
          brief: rawDraft.brief.slice(0, BRIEF_MAX_LENGTH),
        })
      : null;
  return {
    version: GUEST_STATE_VERSION,
    draft: draft?.success ? draft.data : emptyGuestState.draft,
    structured: structured.success ? structured.data : null,
    directions: directions.success ? directions.data : null,
  };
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

/**
 * The generated directions, each at the version on show, but only if they
 * were made for the current structured brief.
 */
export function currentDirections(state: GuestState): Direction[] | null {
  if (!directionsAreCurrent(state)) return null;
  return state.directions!.items.map((item) => {
    const history = directionHistory(state, item.id);
    return history ? history.versions[history.current] : item;
  });
}

/** True when the saved directions were made for the brief the visitor has now. */
function directionsAreCurrent(state: GuestState) {
  const brief = currentStructuredBrief(state);
  return Boolean(brief && state.directions && sameStructuredBrief(state.directions.source, brief));
}

export type DirectionHistory = {
  /** Every version, oldest first. Version 0 is the original. */
  versions: Direction[];
  /** The feedback behind each version; null for the original. */
  feedback: (string | null)[];
  /** Index of the version on show. */
  current: number;
};

/** All versions of one generated direction, or null if it isn't one of the current directions. */
export function directionHistory(state: GuestState, id: string): DirectionHistory | null {
  if (!directionsAreCurrent(state) || !state.directions) return null;
  const original = state.directions.items.find((item) => item.id === id);
  if (!original) return null;
  const saved = state.directions.revisions[id];
  const revisions = saved?.versions ?? [];
  const versions = [original, ...revisions.map((revision) => revision.direction)];
  return {
    versions,
    feedback: [null, ...revisions.map((revision) => revision.feedback)],
    current: Math.min(saved?.current ?? 0, versions.length - 1),
  };
}

/**
 * Saves a refined version of a direction and shows it. Keeps the newest MAX_REVISIONS.
 * `source` is the brief the request was made for: if the visitor made new
 * directions meanwhile, the answer belongs to old ones and is dropped.
 */
export function addRevision(
  source: StructuredBrief,
  id: string,
  direction: Direction,
  feedback: string,
) {
  updateGuestState((state) => {
    if (!state.directions || !sameStructuredBrief(state.directions.source, source)) return state;
    const saved = state.directions.revisions[id]?.versions ?? [];
    const versions = [...saved, { direction, feedback }].slice(-MAX_REVISIONS);
    return {
      ...state,
      directions: {
        ...state.directions,
        revisions: { ...state.directions.revisions, [id]: { versions, current: versions.length } },
      },
    };
  });
}

/** Shows an earlier or later version of a direction (0 is the original). */
export function showVersion(id: string, current: number) {
  updateGuestState((state) => {
    if (!state.directions) return state;
    const versions = state.directions.revisions[id]?.versions ?? [];
    return {
      ...state,
      directions: {
        ...state.directions,
        revisions: {
          ...state.directions.revisions,
          [id]: { versions, current: Math.max(0, Math.min(current, versions.length)) },
        },
      },
    };
  });
}

export function sameStructuredBrief(a: StructuredBrief, b: StructuredBrief) {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function sameDraft(a: BriefDraft, b: BriefDraft) {
  return a.brief.trim() === b.brief.trim() && a.types.join() === b.types.join();
}

/** The moodboard of one of the current generated directions, or null if there is none. */
export function boardItems(state: GuestState, id: string): BoardItem[] | null {
  if (!directionsAreCurrent(state) || !state.directions) return null;
  if (!state.directions.items.some((item) => item.id === id)) return null;
  return state.directions.boards[id] ?? [];
}

/** Applies a change to one direction's board, but only for the directions made for `source`. */
function updateBoard(
  source: StructuredBrief,
  id: string,
  change: (items: BoardItem[]) => BoardItem[],
) {
  updateGuestState((state) => {
    if (!state.directions || !sameStructuredBrief(state.directions.source, source)) return state;
    const items = change(state.directions.boards[id] ?? []).slice(0, MAX_BOARD_ITEMS);
    return {
      ...state,
      directions: { ...state.directions, boards: { ...state.directions.boards, [id]: items } },
    };
  });
}

/** Changes to a direction's moodboard. Each takes the brief the page was showing. */
export const boardActions = {
  add(source: StructuredBrief, id: string, reference: Reference) {
    updateBoard(source, id, (items) =>
      items.some((item) => item.reference.id === reference.id)
        ? items
        : [...items, { reference, note: "", size: "small" }],
    );
  },
  remove(source: StructuredBrief, id: string, referenceId: string) {
    updateBoard(source, id, (items) => items.filter((item) => item.reference.id !== referenceId));
  },
  /** Moves a tile one place earlier (-1) or later (+1). */
  move(source: StructuredBrief, id: string, referenceId: string, by: -1 | 1) {
    updateBoard(source, id, (items) => {
      const from = items.findIndex((item) => item.reference.id === referenceId);
      const to = from + by;
      if (from < 0 || to < 0 || to >= items.length) return items;
      const next = [...items];
      [next[from], next[to]] = [next[to], next[from]];
      return next;
    });
  },
  edit(
    source: StructuredBrief,
    id: string,
    referenceId: string,
    patch: Partial<Pick<BoardItem, "note" | "size">>,
  ) {
    updateBoard(source, id, (items) =>
      items.map((item) => (item.reference.id === referenceId ? { ...item, ...patch } : item)),
    );
  },
};
