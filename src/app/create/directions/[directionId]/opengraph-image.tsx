import { ImageResponse } from "next/og";
import { readableOn } from "@/features/directions/art-colors";
import { generatedDirectionIds } from "@/features/directions/direction-schema";
import { sampleDirections } from "@/features/directions/sample-directions";
import { heavy, og, OgFrame, ogSize } from "@/lib/og";

// The link preview for a direction. Sample directions show their own art,
// title and palette. Generated directions live only in the visitor's browser,
// so the server can't see them: their links get a general preview.

export const alt = "A creative direction from Mood for Thought";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return [...sampleDirections.map(({ id }) => id), ...generatedDirectionIds].map((directionId) => ({
    directionId,
  }));
}

export default async function Image({ params }: { params: Promise<{ directionId: string }> }) {
  const { directionId } = await params;
  const direction = sampleDirections.find(({ id }) => id === directionId);

  if (!direction) {
    return new ImageResponse(
      <OgFrame>
        <div
          style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "center" }}
        >
          <span style={{ fontSize: 30, color: og.ink }}>SOMEONE SHARED</span>
          <span
            style={{
              display: "flex",
              alignSelf: "flex-start",
              marginTop: 12,
              padding: "0 12px",
              background: og.yellow,
              fontSize: 84,
              lineHeight: 1.2,
              ...heavy(og.ink),
            }}
          >
            A CREATIVE DIRECTION.
          </span>
          <span style={{ marginTop: 28, fontSize: 32, color: og.ink }}>
            Make your own from a rough idea, free and with no account.
          </span>
        </div>
      </OgFrame>,
      size,
    );
  }

  const board = direction.palette.find(({ role }) => role === "primary")?.hex ?? og.yellow;
  return new ImageResponse(
    <OgFrame>
      <div style={{ display: "flex", flex: 1, gap: 44, marginTop: 30 }}>
        {/* The direction's poster art. */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            width: 430,
            padding: 32,
            borderRadius: 10,
            border: `4px solid ${og.ink}`,
            background: board,
          }}
        >
          {direction.headline.map((line) => (
            <span key={line} style={{ fontSize: 76, lineHeight: 1.1, ...heavy(readableOn(board)) }}>
              {line}
            </span>
          ))}
        </div>
        <div
          style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "center" }}
        >
          <span style={{ fontSize: 26, color: og.ink }}>{direction.mood.toUpperCase()}</span>
          <span style={{ marginTop: 10, fontSize: 70, lineHeight: 1.1, ...heavy(og.ink) }}>
            {direction.title.toUpperCase()}
          </span>
          <span style={{ marginTop: 18, fontSize: 28, lineHeight: 1.35, color: og.ink }}>
            {direction.subtitle}
          </span>
          <div style={{ display: "flex", gap: 14, marginTop: 30 }}>
            {direction.palette.map(({ hex }) => (
              <div
                key={hex}
                style={{
                  flex: 1,
                  height: 56,
                  borderRadius: 8,
                  background: hex,
                  border: `4px solid ${og.ink}`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </OgFrame>,
    size,
  );
}
