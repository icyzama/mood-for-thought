"use client";

import { useEffect, useState } from "react";

const TYPE_MS = 38;
const DELETE_MS = 14;
const HOLD_MS = 2200;

type State = { line: number; length: number; deleting: boolean };

/** What comes after this step, and how long to wait before showing it. */
function next({ line, length, deleting }: State, lines: readonly string[]): [State, number] {
  const full = lines[line].length;
  if (deleting) {
    if (length === full) return [{ line, length: length - 1, deleting }, HOLD_MS];
    if (length > 0) return [{ line, length: length - 1, deleting }, DELETE_MS];
    return [{ line: (line + 1) % lines.length, length: 0, deleting: false }, DELETE_MS];
  }
  if (length < full) return [{ line, length: length + 1, deleting }, TYPE_MS];
  return [{ line, length, deleting: true }, HOLD_MS];
}

/**
 * Types each line out, holds it, deletes it and moves to the next. It starts
 * on the first line in full, so the server render and visitors who prefer
 * reduced motion see a normal, still sentence. While active is false it shows
 * the current line in full and waits (for example while the box has focus).
 */
export function useTypewriter(lines: readonly string[], active: boolean) {
  const [state, setState] = useState<State>({ line: 0, length: lines[0].length, deleting: true });

  useEffect(() => {
    if (!active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [after, delay] = next(state, lines);
    const timer = window.setTimeout(() => {
      // In a hidden tab, wait and try again rather than typing unseen.
      setState(document.hidden ? { ...state } : after);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [state, active, lines]);

  return active ? lines[state.line].slice(0, state.length) : lines[state.line];
}
