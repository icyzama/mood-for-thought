import type { Metadata } from "next";
import { BriefPage } from "@/features/briefs/brief-page";

export const metadata: Metadata = { title: "Start a brief | Mood for Thought" };

export default function CreatePage() {
  return <BriefPage />;
}
