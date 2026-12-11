# Brand

Mood for Thought speaks first to **students and creators**: design students, content creators and first-time founders. The brand is loud, friendly and a little playful, like a sticker on a laptop.

## The Mood Sticker

The logo is a smiling, scalloped vinyl sticker. It has 12 even bumps, a cream die-cut border, an ink outline and a hard ink shadow that falls to the bottom right.

Code: `src/components/brand/mood-sticker.tsx` (`<MoodSticker />`). Use the component. Don't copy the SVG into other files, so every sticker stays identical. The only copy is `src/app/icon.svg`, because Next.js needs the favicon as a file.

### Moods

One sticker, four faces. **Only Happy is the logo.** The other moods appear only in their moments, so they keep their meaning.

| Mood       | Color  | Use it for                                         |
| ---------- | ------ | -------------------------------------------------- |
| `happy`    | Blue   | The logo: header, favicon, app icon, social avatar |
| `thinking` | Pink   | While the AI works (reading a brief, sketching)    |
| `wink`     | Green  | Success: directions ready, project saved           |
| `hmm`      | Yellow | Errors, empty states and the "page not found" page |

```tsx
<MoodSticker />                              // happy, 32px, decorative
<MoodSticker mood="thinking" size={40} />    // loading
<MoodSticker mood="hmm" label="Error" />     // with a label for screen readers
<MoodSticker simple size={16} />             // tiny sizes
```

### Sizes

- **24px and up:** the full sticker (border, shadow, shine, cheeks).
- **Below 24px:** pass `simple`. It drops the border and details and thickens the outline so it stays readable. The favicon uses this version.
- Leave clear space around the sticker of at least half its width.

### Don't

- Recolor the Happy sticker or use another mood as the logo.
- Stretch, rotate (except in an animation), or add effects such as gradients or glows.
- Put the sticker on a busy photo. The cream border helps on flat colors, not on noise.

## Wordmark

`MOOD FOR THOUGHT` in Bricolage Grotesque ExtraBold, uppercase, slightly tightened, with a blue smile curve under **THOUGHT** that echoes the sticker's smile. The header lockup (sticker + wordmark) is `src/components/brand/logo.tsx`.

## Icons

| File                                                          | What it is                                                                                                      |
| ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `src/app/icon.svg`                                            | Browser tab icon (the simple sticker). Fixes the old 404.                                                       |
| `src/app/apple-icon.tsx`                                      | 180px home-screen icon: the sticker on a yellow tile, generated at build time.                                  |
| `src/app/opengraph-image.tsx`                                 | 1200×630 link preview for the site: the headline and a palette strip.                                           |
| `src/app/create/directions/[directionId]/opengraph-image.tsx` | Link preview per direction. Samples show their art, title and palette; generated directions get a general card. |

Link previews share their frame and colors through `src/lib/og.tsx`. ImageResponse only has Geist Regular built in, so headlines get a thin same-color outline (`heavy()`) to look bold without shipping a font file.

## Colors

The brand uses the tokens in `src/app/globals.css`: ink `#171513`, paper `#faf8f0`, cream `#fffdf6`, blue `#3863db`, pink `#f45aa0`, green `#51c59d`, yellow `#f7c945`. Each mood owns one color; ink and cream are for outlines and text.

On a direction's own pages the palette comes from the direction instead. `readableOn(hex)` in `src/features/directions/art-colors.ts` picks ink or cream text to suit it.

## Labels

Small uppercase labels are IBM Plex Mono Bold, with two sizes so they stay readable:

| Class         | Phone | Desktop | Use it for               |
| ------------- | ----- | ------- | ------------------------ |
| `text-label`  | 13px  | 12px    | Labels and stickers      |
| `text-action` | 14px  | 13px    | Buttons and action links |

Don't go smaller, and keep uppercase for labels, buttons and headlines. Sentences use DM Sans in normal case.

## Figma

The sticker replaces the pink-circle logo in the approved Figma designs. The Figma file still needs this, along with the newer label sizes, the redesigned pages and the moodboard screen. Until then, follow the code. The concept sheet used to choose it is kept in [logo-picks.html](logo-picks.html): download it, or open it from a local copy of the repo, to see it in a browser.
