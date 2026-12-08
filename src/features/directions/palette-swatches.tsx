"use client";

import { useEffect, useState } from "react";
import type { Direction } from "./direction-schema";

type Palette = Direction["palette"];

/** "Golden yellow" → "golden-yellow", for CSS custom property names. */
function slug(name: string) {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "color"
  );
}

/** The palette as CSS custom properties, ready to paste into a stylesheet. */
export function paletteCss(palette: Palette) {
  const used = new Set<string>();
  const lines = palette.map(({ name, hex }) => {
    let key = slug(name);
    for (let n = 2; used.has(key); n++) key = `${slug(name)}-${n}`;
    used.add(key);
    return `  --${key}: ${hex.toLowerCase()};`;
  });
  return `:root {\n${lines.join("\n")}\n}\n`;
}

const label = "font-label text-label font-bold";

/**
 * The direction's palette as buttons: click a swatch to copy its hex code,
 * or copy the whole palette as CSS. A status line confirms each copy.
 */
export function PaletteSwatches({ palette }: { palette: Palette }) {
  const [message, setMessage] = useState("");

  // Clear the confirmation after a moment so it doesn't linger.
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => setMessage(""), 2200);
    return () => window.clearTimeout(timer);
  }, [message]);

  async function copy(text: string, done: string) {
    try {
      await navigator.clipboard.writeText(text);
      setMessage(done);
    } catch {
      setMessage("Couldn’t copy. Your browser blocked the clipboard.");
    }
  }

  return (
    <div>
      <ul className="flex gap-[9px] md:gap-[10px]" aria-label="Color palette">
        {palette.map(({ name, hex }, index) => {
          const code = hex.toUpperCase();
          return (
            <li key={index} className="w-[min(23%,64px)]">
              <button
                type="button"
                onClick={() => copy(code, `Copied ${name} ${code}`)}
                aria-label={`Copy ${name}, ${code}`}
                title={`${name} ${code}`}
                style={{ backgroundColor: hex, animationDelay: `${300 + index * 90}ms` }}
                className="block h-11 w-full cursor-copy rounded-[3px] border-[1.5px] border-ink motion-safe:animate-pop motion-safe:transition-transform motion-safe:hover:-translate-y-[2px] md:h-[34px]"
              />
              <span aria-hidden="true" className={`${label} mt-1 block text-stone`}>
                {code}
              </span>
            </li>
          );
        })}
      </ul>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => copy(paletteCss(palette), "Copied the palette as CSS")}
          className={`${label} min-h-11 cursor-pointer rounded-[3px] border-[1.5px] border-ink bg-white px-3 motion-safe:hover:animate-wiggle md:min-h-8`}
        >
          COPY AS CSS
        </button>
        <p role="status" className="text-[13px] leading-[1.4] text-stone">
          {message}
        </p>
      </div>
    </div>
  );
}
