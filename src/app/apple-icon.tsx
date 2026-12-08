import { ImageResponse } from "next/og";
import { MoodSticker } from "@/components/brand/mood-sticker";

// The home-screen icon on iPhones and iPads: the sticker on a yellow tile.
// iOS rounds the corners itself, so the tile is a plain square.

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f7c945",
      }}
    >
      <MoodSticker size={132} />
    </div>,
    size,
  );
}
