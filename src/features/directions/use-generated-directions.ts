"use client";

import { useEffect, useState } from "react";
import { z } from "zod";
import type { StructuredBrief } from "@/features/briefs/brief-schema";
import {
  currentDirections,
  currentStructuredBrief,
  updateGuestState,
  useGuestState,
} from "@/features/guest/guest-store";
import { postJson, type PostResult } from "@/lib/post-json";
import { directionSchema, type Direction } from "./direction-schema";

const directionsResponseSchema = z.object({ directions: z.array(directionSchema).length(3) });
type DirectionsResponse = z.infer<typeof directionsResponseSchema>;

/*
 * Requests that are still running, by brief. React runs effects twice in
 * development, and a visitor may leave and come back while one is running:
 * both reuse the same request instead of paying for a second AI call.
 */
const inFlight = new Map<string, Promise<PostResult<DirectionsResponse>>>();

function requestDirections(brief: StructuredBrief, key: string) {
  let request = inFlight.get(key);
  if (!request) {
    request = postJson(
      "/api/directions",
      { brief },
      directionsResponseSchema,
      "Something went wrong sketching your directions. Please try again.",
    );
    inFlight.set(key, request);
    // Save the result even if the visitor has left the page, so it's ready when they return.
    void request.then((result) => {
      inFlight.delete(key);
      if ("data" in result) {
        updateGuestState((state) => ({
          ...state,
          directions: { source: brief, items: result.data.directions, revisions: {}, boards: {} },
        }));
      }
    });
  }
  return request;
}

export type DirectionsView =
  | { kind: "samples" }
  | { kind: "loading"; brief: StructuredBrief }
  | { kind: "ready"; brief: StructuredBrief; directions: Direction[] }
  | { kind: "error"; brief: StructuredBrief; message: string; retry: () => void };

/**
 * What the directions page should show. With a structured brief and no
 * directions for it yet, this generates them once and keeps them in the guest store.
 */
export function useGeneratedDirections(): DirectionsView {
  const state = useGuestState();
  const brief = currentStructuredBrief(state);
  const directions = currentDirections(state);
  const key = brief ? JSON.stringify(brief) : null;
  const [failure, setFailure] = useState<{ key: string; message: string } | null>(null);
  const failed = failure && failure.key === key ? failure.message : null;
  const shouldRequest = brief !== null && directions === null && failed === null;

  useEffect(() => {
    if (!shouldRequest || !brief || !key) return;
    let active = true;
    void requestDirections(brief, key).then((result) => {
      if (active && "error" in result) setFailure({ key, message: result.error });
    });
    return () => {
      active = false;
    };
  }, [shouldRequest, brief, key]);

  if (!brief) return { kind: "samples" };
  if (directions) return { kind: "ready", brief, directions };
  if (failed) return { kind: "error", brief, message: failed, retry: () => setFailure(null) };
  return { kind: "loading", brief };
}
