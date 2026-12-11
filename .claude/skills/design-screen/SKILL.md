---
name: design-screen
description: Visual rules for Mood for Thought screens and components. Use when building or restyling anything visible, including pages, buttons, labels, animations, the mascot or empty states.
---

# Design a screen

The look is loud, friendly and handmade: stickers, ink outlines and ruled paper. Full rules: [brand.md](../../../docs/brand.md) and [motion.md](../../../docs/motion.md).

## Before starting

Check the Figma design linked in the README. Some screens differ from it on purpose: the logo, label sizes, and the landing, create, directions and detail pages. For those, follow the code and `docs/brand.md`.

## Styling

- Tailwind classes only. Use the tokens in `src/app/globals.css`, not raw hex values.
- Mobile first. `md:` starts at 701px and `max-md:` is phones only.
- Small uppercase labels use `font-label text-label font-bold`, and buttons use `text-action`. Don't go smaller. Keep uppercase for labels and headlines.
- Outlines are `border-[1.5px] border-ink`.
- Two classes setting the same property don't reliably override each other. Use Tailwind's `!` suffix, or remove one.

## Reuse these

| Need                         | Use                                              |
| ---------------------------- | ------------------------------------------------ |
| Header, footer, missing page | `src/components/ui/`                             |
| Logo and mascot              | `<MoodSticker />`, with the mood that fits       |
| Hand-drawn marks             | `src/components/brand/doodles.tsx`               |
| Sticker labels               | `sticker` in `src/features/directions/styles.ts` |
| A direction's own colors     | `artStyle(palette)` and `readableOn(hex)`        |

## Every screen needs

- Desktop and phone layouts, with no sideways scrolling.
- Tap targets at least 44px tall on phones.
- Empty, loading and error states. The mascot is `hmm`, `thinking` and `hmm`.
- `motion-safe:` on every animation, and one animation per element.
- Labels for screen readers, and `role="status"` for changes they'd miss. Decoration is `aria-hidden`.
- Hidden text placed outside colored swatches, so it doesn't fail contrast checks.

Then check it with [test-app](../test-app/SKILL.md).
