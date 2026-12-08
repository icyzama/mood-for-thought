import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DirectionDetail } from "@/features/directions/direction-detail";
import { generatedDirectionIds } from "@/features/directions/direction-schema";
import { GeneratedDirectionDetail } from "@/features/directions/generated-direction-detail";
import { sampleDirections } from "@/features/directions/sample-directions";

type Props = PageProps<"/create/directions/[directionId]">;

const isGeneratedId = (id: string) => (generatedDirectionIds as readonly string[]).includes(id);

// Every page is built ahead of time: the samples, plus one shell per generated
// direction, which is filled in from the visitor's browser storage.
export function generateStaticParams() {
  return [...sampleDirections.map(({ id }) => id), ...generatedDirectionIds].map((directionId) => ({
    directionId,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { directionId } = await params;
  if (isGeneratedId(directionId)) return { title: "Your Direction | Mood for Thought" };
  const direction = sampleDirections.find(({ id }) => id === directionId);
  return { title: `${direction?.title ?? "Direction not found"} | Mood for Thought` };
}

export default async function DirectionDetailPage({ params }: Props) {
  const { directionId } = await params;
  if (isGeneratedId(directionId)) return <GeneratedDirectionDetail directionId={directionId} />;

  const position = sampleDirections.findIndex(({ id }) => id === directionId);
  const direction = sampleDirections[position];
  if (!direction) notFound();

  return (
    <DirectionDetail
      direction={direction}
      position={position + 1}
      total={sampleDirections.length}
    />
  );
}
