import { ImageResponse } from "next/og";
import { heavy, og, OgFrame, ogSize } from "@/lib/og";

// The link preview for the site, shown when someone shares a link in a chat app.

export const alt = "Mood for Thought: good ideas start with a little mess.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <OgFrame>
      <div style={{ display: "flex", flex: 1, alignItems: "center", gap: 48 }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <span style={{ fontSize: 78, lineHeight: 1.12, ...heavy(og.ink) }}>GOOD IDEAS</span>
          <span style={{ fontSize: 78, lineHeight: 1.12, ...heavy(og.ink) }}>START WITH A</span>
          <span
            style={{
              display: "flex",
              alignSelf: "flex-start",
              marginTop: 8,
              padding: "0 12px",
              background: og.yellow,
              fontSize: 78,
              lineHeight: 1.2,
              ...heavy(og.ink),
            }}
          >
            LITTLE MESS.
          </span>
          <span style={{ marginTop: 28, fontSize: 30, color: og.ink }}>
            Turn a rough idea into a creative direction.
          </span>
        </div>
        {/* A palette strip, like the one a direction gets. */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14, width: 230 }}>
          {[og.green, og.yellow, og.pink, og.blue].map((color) => (
            <div
              key={color}
              style={{
                height: 74,
                borderRadius: 8,
                background: color,
                border: `4px solid ${og.ink}`,
              }}
            />
          ))}
        </div>
      </div>
    </OgFrame>,
    size,
  );
}
