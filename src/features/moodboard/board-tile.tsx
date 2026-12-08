"use client";

import { useState } from "react";
import { ReferenceCredit } from "@/features/references/reference-credit";
import { BOARD_NOTE_MAX_LENGTH, type BoardItem } from "./board-schema";

type Props = {
  item: BoardItem;
  position: number;
  total: number;
  onMove: (by: -1 | 1) => void;
  onEdit: (patch: Partial<Pick<BoardItem, "note" | "size">>) => void;
  onRemove: () => void;
};

const control =
  "inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[3px] border-[1.5px] border-ink bg-white px-2 font-label text-[11px] leading-[normal] font-bold disabled:cursor-not-allowed disabled:opacity-40 md:min-h-8 md:min-w-8";

/** One pinned reference: the photo, its credit, a note, and controls to arrange it. */
export function BoardTile({ item, position, total, onMove, onEdit, onRemove }: Props) {
  const { reference, size } = item;
  // Type freely; the note is saved when the field loses focus.
  const [note, setNote] = useState(item.note);
  const large = size === "large";
  const label = `photo ${position} of ${total}`;

  return (
    <li
      data-reference-id={reference.id}
      className={`flex min-w-0 flex-col rounded-[5px] border-[1.5px] border-ink bg-white p-2 motion-safe:animate-pop ${large ? "col-span-2 row-span-2" : ""}`}
    >
      {/* Unsplash asks apps to load images straight from its own servers, sized by URL. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={large ? reference.imageUrl : reference.thumbUrl}
        alt={reference.description}
        width={reference.width}
        height={reference.height}
        style={{ backgroundColor: reference.color }}
        className="block min-h-[120px] w-full flex-1 rounded-[3px] object-cover"
      />
      <ReferenceCredit reference={reference} className="mt-[6px]" />
      <label className="mt-2 block">
        <span className="sr-only">Note for {label}</span>
        <input
          value={note}
          onChange={(event) => setNote(event.target.value)}
          onBlur={() => note !== item.note && onEdit({ note: note.trim() })}
          maxLength={BOARD_NOTE_MAX_LENGTH}
          placeholder="Add a note…"
          className="min-h-11 w-full rounded-[3px] border border-ink/40 bg-cream px-2 text-[13px] placeholder:text-muted placeholder:opacity-100 md:min-h-8"
        />
      </label>
      <div className="mt-2 flex flex-wrap gap-[6px]">
        <button
          type="button"
          className={control}
          data-control="earlier"
          onClick={() => onMove(-1)}
          disabled={position === 1}
          aria-label={`Move ${label} earlier`}
        >
          ←
        </button>
        <button
          type="button"
          className={control}
          data-control="later"
          onClick={() => onMove(1)}
          disabled={position === total}
          aria-label={`Move ${label} later`}
        >
          →
        </button>
        <button
          type="button"
          className={control}
          onClick={() => onEdit({ size: large ? "small" : "large" })}
          aria-pressed={large}
          aria-label={`Make ${label} ${large ? "smaller" : "bigger"}`}
        >
          {large ? "SMALL" : "BIG"}
        </button>
        <button
          type="button"
          className={`${control} ml-auto`}
          data-control="remove"
          onClick={onRemove}
          aria-label={`Remove ${label} from the board`}
        >
          ✕
        </button>
      </div>
    </li>
  );
}
