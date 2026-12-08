import type { Metadata } from "next";
import { generatedDirectionIds } from "@/features/directions/direction-schema";
import { sampleDirections } from "@/features/directions/sample-directions";
import { MoodboardPage } from "@/features/moodboard/moodboard-page";

type Props = PageProps<"/create/directions/[directionId]/moodboard">;

export const metadata: Metadata = { title: "Your Moodboard | Mood for Thought" };

// Built ahead of time like the detail pages. Boards live in the visitor's
// browser, so the page fills itself in there; samples explain that boards
// belong to the visitor's own directions.
export function generateStaticParams() {
  return [...sampleDirections.map(({ id }) => id), ...generatedDirectionIds].map((directionId) => ({
    directionId,
  }));
}

export default async function Page({ params }: Props) {
  const { directionId } = await params;
  return <MoodboardPage directionId={directionId} />;
}
