import type { Direction } from "@/features/directions/direction-schema";
import { readableOn } from "@/features/directions/art-colors";
import type { BoardItem } from "./board-schema";

/*
 * Draws a moodboard onto a canvas and returns it as a PNG, all in the browser.
 * Photos load straight from Unsplash with crossOrigin="anonymous" (Unsplash
 * allows it), otherwise the browser would refuse to export the canvas.
 */

const WIDTH = 1600;
const PAD = 64;
const GAP = 20;
const COLUMNS = 3;
const CELL_W = (WIDTH - PAD * 2 - GAP * (COLUMNS - 1)) / COLUMNS;
const CELL_H = Math.round(CELL_W * 0.75);

const INK = "#171513";
const PAPER = "#faf8f0";
const CREAM = "#fffdf6";
const STONE = "#6b655c";

/** The CSS font stack next/font registered under a variable, e.g. --font-bricolage. */
function fontStack(variable: string, fallback: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(variable).trim() || fallback;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

/**
 * Places tiles on a 3-column grid like the page does (CSS grid-flow dense):
 * each tile takes the first free spot it fits, large tiles are 2×2.
 */
function placeTiles(items: BoardItem[]) {
  const taken: boolean[][] = [];
  const free = (row: number, col: number) => !taken[row]?.[col];
  return items.map((item) => {
    const span = item.size === "large" ? 2 : 1;
    for (let row = 0; ; row++) {
      for (let col = 0; col + span <= COLUMNS; col++) {
        let fits = true;
        for (let r = row; r < row + span && fits; r++)
          for (let c = col; c < col + span && fits; c++) fits = free(r, c);
        if (!fits) continue;
        for (let r = row; r < row + span; r++)
          for (let c = col; c < col + span; c++) (taken[r] ??= [])[c] = true;
        return { item, row, col, span };
      }
    }
  });
}

/** Splits text into lines that fit `width` with the context's current font. */
function wrap(context: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && context.measureText(next).width > width) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

/** Draws `image` to fill the box, cropping the overflow like CSS object-fit: cover. */
function drawCover(
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  const scale = Math.max(w / image.naturalWidth, h / image.naturalHeight);
  const sw = w / scale;
  const sh = h / scale;
  context.drawImage(
    image,
    (image.naturalWidth - sw) / 2,
    (image.naturalHeight - sh) / 2,
    sw,
    sh,
    x,
    y,
    w,
    h,
  );
}

function roundRect(context: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  context.beginPath();
  context.roundRect(x, y, w, h, 8);
}

export type BoardExport = { blob: Blob; missing: number };

export async function exportBoard(direction: Direction, items: BoardItem[]): Promise<BoardExport> {
  await document.fonts.ready;
  const heading = fontStack("--font-bricolage", "sans-serif");
  const body = fontStack("--font-dm-sans", "sans-serif");
  const label = fontStack("--font-plex-mono", "monospace");

  const tiles = placeTiles(items);
  const rows = Math.max(1, ...tiles.map(({ row, span }) => row + span));
  const images = await Promise.all(items.map(({ reference }) => loadImage(reference.imageUrl)));

  // Measure the credits first, so the canvas is tall enough for them.
  const measure = document.createElement("canvas").getContext("2d")!;
  measure.font = `400 20px ${body}`;
  const creators = [...new Set(items.map(({ reference }) => reference.creatorName))];
  const credits = wrap(measure, `Photos from Unsplash by ${creators.join(", ")}.`, WIDTH - PAD * 2);

  const headerH = 230;
  const gridH = rows * CELL_H + (rows - 1) * GAP;
  const height = headerH + gridH + 60 + credits.length * 30 + PAD;

  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = height;
  const context = canvas.getContext("2d")!;

  // Paper and frame.
  context.fillStyle = PAPER;
  context.fillRect(0, 0, WIDTH, height);
  context.strokeStyle = INK;
  context.lineWidth = 12;
  context.strokeRect(6, 6, WIDTH - 12, height - 12);

  // Header: label, title, palette.
  const board = direction.palette[0]?.hex ?? "#f7c945";
  context.textBaseline = "alphabetic";
  context.fillStyle = INK;
  context.font = `700 18px ${label}`;
  context.fillText(`MOODBOARD · ${direction.mood.toUpperCase()}`, PAD, PAD + 18);
  context.font = `800 72px ${heading}`;
  context.fillText(direction.title.toUpperCase(), PAD, PAD + 100, WIDTH - PAD * 2 - 420);
  context.fillStyle = board;
  context.fillRect(PAD, PAD + 118, Math.min(422, WIDTH - PAD * 2), 10);

  const swatch = 76;
  direction.palette.forEach(({ hex }, index) => {
    const x = WIDTH - PAD - (direction.palette.length - index) * (swatch + 12) + 12;
    roundRect(context, x, PAD + 30, swatch, swatch);
    context.fillStyle = hex;
    context.fill();
    context.lineWidth = 3;
    context.strokeStyle = INK;
    context.stroke();
    context.fillStyle = INK;
    context.font = `700 14px ${label}`;
    context.textAlign = "center";
    context.fillText(hex.toUpperCase(), x + swatch / 2, PAD + 30 + swatch + 24);
    context.textAlign = "left";
  });

  // Tiles.
  let missing = 0;
  tiles.forEach(({ item, row, col, span }, index) => {
    const x = PAD + col * (CELL_W + GAP);
    const y = headerH + row * (CELL_H + GAP);
    const w = span * CELL_W + (span - 1) * GAP;
    const h = span * CELL_H + (span - 1) * GAP;
    const image = images[index];

    context.save();
    roundRect(context, x, y, w, h);
    context.clip();
    if (image) {
      drawCover(context, image, x, y, w, h);
    } else {
      // The photo couldn't load: a labelled placeholder keeps the layout honest.
      missing += 1;
      context.fillStyle = item.reference.color;
      context.fillRect(x, y, w, h);
      context.fillStyle = readableOn(item.reference.color);
      context.font = `400 20px ${body}`;
      context.fillText(`Photo by ${item.reference.creatorName}`, x + 20, y + 40, w - 40);
    }

    if (item.note) {
      context.font = `400 20px ${body}`;
      const lines = wrap(context, item.note, w - 32).slice(0, 3);
      const bandH = 24 + lines.length * 26;
      context.fillStyle = CREAM;
      context.fillRect(x, y + h - bandH, w, bandH);
      context.fillStyle = INK;
      lines.forEach((line, n) => context.fillText(line, x + 16, y + h - bandH + 32 + n * 26));
    }
    context.restore();

    roundRect(context, x, y, w, h);
    context.lineWidth = 3;
    context.strokeStyle = INK;
    context.stroke();
  });

  // Credits, as Unsplash asks, and where the board came from.
  const creditsY = headerH + gridH + 50;
  context.fillStyle = STONE;
  context.font = `400 20px ${body}`;
  credits.forEach((line, n) => context.fillText(line, PAD, creditsY + n * 30));
  context.font = `700 16px ${label}`;
  context.textAlign = "right";
  context.fillText("MADE WITH MOOD FOR THOUGHT", WIDTH - PAD, height - PAD / 2);

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("The browser couldn’t create the image.");
  return { blob, missing };
}

/** "Midnight Oil" → "midnight-oil-moodboard.png" */
export function exportFileName(title: string) {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${slug || "my"}-moodboard.png`;
}
