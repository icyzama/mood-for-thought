import type { Metadata } from "next";
import { DirectionsPage } from "@/features/directions/directions-page";

export const metadata: Metadata = { title: "Creative Directions | Mood for Thought" };

export default function CreativeDirectionsPage() {
  return <DirectionsPage />;
}
