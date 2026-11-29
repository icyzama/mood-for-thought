"use client";

import type { SetStateAction } from "react";
import { emptyGuestState, updateGuestState, useGuestState } from "@/features/guest/guest-store";
import type { BriefDraft } from "./brief-schema";

export { emptyBrief, projectTypes, type BriefDraft, type ProjectType } from "./brief-schema";

/** Reads and updates the visitor's brief draft, which is kept in the guest store. */
export function useBriefDraft() {
  const { draft } = useGuestState();

  function setDraft(action: SetStateAction<BriefDraft>) {
    updateGuestState((state) => ({
      ...state,
      draft: typeof action === "function" ? action(state.draft) : action,
    }));
  }

  return { draft, setDraft };
}

/** Clears the brief and anything made from it. */
export function resetGuestBrief() {
  updateGuestState(() => emptyGuestState);
}
