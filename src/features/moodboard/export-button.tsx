"use client";

import { useState } from "react";
import type { Direction } from "@/features/directions/direction-schema";
import type { BoardItem } from "./board-schema";
import { exportBoard, exportFileName } from "./export-board";

/** Downloads the board as a PNG, with a status line for how it went. */
export function ExportButton({ direction, items }: { direction: Direction; items: BoardItem[] }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function download() {
    setBusy(true);
    setMessage("");
    try {
      const { blob, missing } = await exportBoard(direction, items);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = exportFileName(direction.title);
      link.click();
      // Give the browser a moment to start the download before freeing the file.
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setMessage(
        missing
          ? `Downloaded. ${missing} ${missing === 1 ? "photo" : "photos"} couldn’t load and show as a placeholder.`
          : "Downloaded your board as a PNG.",
      );
    } catch {
      setMessage("Couldn’t make the image. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={download}
        disabled={busy || items.length === 0}
        className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[3px] border-[1.5px] border-ink bg-ink px-4 font-label text-action leading-[normal] font-bold text-white disabled:cursor-not-allowed disabled:bg-stone md:min-h-10"
      >
        {busy ? "MAKING IMAGE…" : "DOWNLOAD PNG"}
        <span aria-hidden="true">↓</span>
      </button>
      <p role="status" className="text-[13px] leading-[1.4] text-stone">
        {message}
      </p>
    </div>
  );
}
