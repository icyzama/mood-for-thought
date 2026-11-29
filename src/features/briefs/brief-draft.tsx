"use client";

import { createContext, useContext, useState } from "react";
import type { Dispatch, ReactNode, SetStateAction } from "react";

export const projectTypes = ["Branding", "Packaging"] as const;
export type ProjectType = (typeof projectTypes)[number];

export type BriefDraft = {
  brief: string;
  types: ProjectType[];
};

export const emptyBrief: BriefDraft = { brief: "", types: ["Branding"] };

const BriefDraftContext = createContext<{
  draft: BriefDraft;
  setDraft: Dispatch<SetStateAction<BriefDraft>>;
} | null>(null);

/** Keeps the visitor's brief while they move between the /create steps. */
export function BriefDraftProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState(emptyBrief);

  return <BriefDraftContext value={{ draft, setDraft }}>{children}</BriefDraftContext>;
}

export function useBriefDraft() {
  const context = useContext(BriefDraftContext);
  if (!context) throw new Error("The brief draft requires a BriefDraftProvider.");
  return context;
}
