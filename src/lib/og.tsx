import type { ReactNode } from "react";
import { MoodSticker } from "@/components/brand/mood-sticker";

/*
 * Shared pieces for the link preview images (opengraph-image.tsx files).
 * ImageResponse draws with its built-in Geist Regular. There is no bold file,
 * so headlines get a thin outline in their own color to read as heavy.
 */

export const ogSize = { width: 1200, height: 630 };

export const og = {
  ink: "#171513",
  paper: "#faf8f0",
  cream: "#fffdf6",
  yellow: "#f7c945",
  pink: "#f45aa0",
  green: "#51c59d",
  blue: "#3863db",
};

/** Heavy-looking text: Geist Regular with a stroke in the same color. */
export function heavy(color: string, stroke = 3) {
  return { color, WebkitTextStroke: `${stroke}px ${color}` } as const;
}

/** The page frame every preview shares: paper, an ink border and the logo. */
export function OgFrame({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: og.paper,
        border: `14px solid ${og.ink}`,
        padding: "44px 56px",
        fontFamily: "Geist",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <MoodSticker size={56} />
        <span style={{ fontSize: 30, ...heavy(og.ink, 1) }}>MOOD FOR THOUGHT</span>
      </div>
      {children}
    </div>
  );
}
