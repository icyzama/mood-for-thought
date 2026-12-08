"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/*
 * The last line of the landing headline: "GOOD IDEAS START WITH A ___".
 * Every 1.5 seconds a new phrase drops in with its own highlighter color.
 *
 * Phrases stay at 12 characters or fewer so they fit on one line on a phone
 * and the page never jumps. Screen readers and visitors who prefer reduced
 * motion get the first phrase only.
 */
const words = [
  { text: "LITTLE MESS.", color: "var(--color-yellow)" },
  { text: "WILD HUNCH.", color: "var(--color-pink)" },
  { text: "ROUGH IDEA.", color: "var(--color-green)" },
  { text: "BRAIN DUMP.", color: "var(--color-yellow)" },
  { text: "FUNNY DOODLE", color: "var(--color-pink)" },
];

const INTERVAL_MS = 1500;

export function RotatingWord() {
  const [index, setIndex] = useState(0);
  // Hovering the phrase holds it still, so it can be read; a hidden tab also pauses.
  const hovered = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    // Give the first phrase time to land with the page entrance before it changes.
    let timer: number | undefined;
    const start = window.setTimeout(() => {
      timer = window.setInterval(() => {
        if (hovered.current || document.hidden) return;
        setIndex((i) => (i + 1) % words.length);
      }, INTERVAL_MS);
    }, INTERVAL_MS);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(timer);
    };
  }, []);

  const word = words[index];
  return (
    <>
      <span className="sr-only">{words[0].text}</span>
      {/* A new key restarts both animations for each phrase. The outer span drops in and
          the inner one sweeps its highlighter, since one element can run only one animation list. */}
      <span
        key={word.text}
        aria-hidden="true"
        onPointerEnter={() => (hovered.current = true)}
        onPointerLeave={() => (hovered.current = false)}
        className="inline-block motion-safe:animate-word-in"
      >
        <span
          style={{ "--highlight": word.color } as CSSProperties}
          className="-ml-[5px] inline-block px-[5px] whitespace-nowrap highlight-sweep"
        >
          {word.text}
        </span>
      </span>
    </>
  );
}
