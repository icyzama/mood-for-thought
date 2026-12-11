# File structure

The responsive Next.js app follows this layout. Folders marked "planned" are empty placeholders.

```text
mood-for-thought/
├── .claude/skills/             Step-by-step guides for working on the project, and test tools
├── .github/workflows/          Checks that run on every pull request
├── docs/                       Product and implementation decisions
├── public/                     Static files served as-is (empty for now)
├── src/
│   ├── app/                    Next.js pages, layouts, and server routes
│   ├── components/brand/       The Mood Sticker, wordmark and doodles (see brand.md)
│   ├── components/ui/          Shared header, footer and empty state
│   ├── features/
│   │   ├── landing/             Landing page and its live demo
│   │   ├── auth/                Planned: sign-in and save gate
│   │   ├── briefs/              Idea entry, live mood, brief schema and summary
│   │   ├── guest/               Versioned localStorage store for guests
│   │   ├── directions/          Direction cards, detail, and refinement
│   │   ├── references/          Asset search and source/license display
│   │   ├── moodboard/           Moodboard editing and presentation
│   │   └── projects/            Planned: saved projects
│   ├── lib/
│   │   ├── ai/                  Server-only OpenAI client, prompts and validation
│   │   ├── references/          Server-only asset-source clients (Unsplash)
│   │   └── supabase/            Planned: client/server setup and data access
│   └── types/                  Planned: types shared across features
└── supabase/migrations/        Planned: versioned SQL schema and RLS policies
```

## Routes

| Route                                        | Purpose                                             |
| -------------------------------------------- | --------------------------------------------------- |
| `/`                                          | Landing page and start of a new brief               |
| `/create`                                    | Enter and confirm a branding brief                  |
| `/create/directions`                         | Compare three generated directions                  |
| `/create/directions/[directionId]`           | Inspect and refine one direction                    |
| `/create/directions/[directionId]/moodboard` | Find real photos and arrange a board                |
| `/projects`                                  | Planned: list saved projects; requires sign-in      |
| `/projects/[projectId]`                      | Planned: resume a saved project; requires ownership |
| `/auth/callback`                             | Planned: complete the chosen Supabase sign-in flow  |
| `POST /api/briefs/structure`                 | Turn a rough brief into a structured one            |
| `POST /api/directions`                       | Three directions for a structured brief             |
| `POST /api/directions/refine`                | A new version of one direction from notes           |
| `GET /api/references`                        | Search Unsplash photos for a query                  |
| `POST /api/references/track`                 | Tell Unsplash a photo was added to a board          |

Keep page files in `src/app` thin. Put the feature's forms, state, validation, and view components under its `src/features` folder. Use `src/components/ui` only for genuinely shared controls. Keep secrets, AI calls, and trusted asset-source requests on the server.

## AI responses

Every AI call goes through `generateStructured` in `src/lib/ai/openai.ts`. It sends a zod schema to OpenAI as the Structured Outputs format, validates the answer against the same schema on the server, retries once if the answer is invalid, and otherwise throws an `AiError` that routes turn into a clear message. OpenAI rejects `minLength`/`maxLength`, so string limits are written as zod refinements (see `text()` in `src/lib/schema-text.ts`): the server still checks them, but they are left out of the schema sent to the model.

### Font pairings

Each direction picks one of six curated font pairings (`typePairing` in `direction-schema.ts`), and the type card shows the real fonts. The fonts are set up in `src/features/directions/type-pairings.ts` with `next/font` and `preload: false`. That way they're self-hosted and a font downloads only when a card shows it. The schema keeps just the ids, so server code never imports fonts. To add a pairing, add its id to `typePairingIds`, describe its feel in the schema's `.describe()` text, and add its fonts to `typePairings`. TypeScript will flag a missing entry.

### Refinement

On a generated direction's page, the visitor describes a change and `POST /api/directions/refine` returns a full new version of that direction (`src/lib/ai/refine-direction.ts`). Versions are never overwritten: they are stored in the guest state under `directions.revisions`, keyed by direction id, with `current` pointing at the version on show (0 is the original). The newest eight refinements are kept. Because the history lives inside `directions`, generating new directions starts a fresh history, and an answer that arrives after the visitor made new directions is dropped. Sample directions keep the local note instead, since there is no brief to refine against.

### Mixing directions

The refine form also lists the other generated directions under **Mix with**. Picking one sends it as `mixWith` in the same `POST /api/directions/refine` request. The AI keeps the current direction as the base, borrows the other one's strongest qualities and gives the blend a new title. The result is stored like any refinement, with the feedback "Mixed with <title>", so it can be stepped back from.

### Copying a palette

On a direction's page each palette swatch is a button that copies its hex code, and **Copy as CSS** copies the palette as custom properties named after the colors (`--golden-yellow: #f7c945;`). See `src/features/directions/palette-swatches.tsx`. A `role="status"` line confirms each copy, so screen readers announce it too.

### References and moodboard

The reference finder searches **Unsplash** through `GET /api/references` (`src/lib/references/unsplash.ts`). The key, `UNSPLASH_ACCESS_KEY`, stays on the server. Credits, links and the license come from Unsplash, never from the AI. Following Unsplash's API guidelines:

- images load straight from Unsplash's servers, which is why these components use plain `<img>` tags
- every credit links to the photographer and the photo, with `utm_source=mood_for_thought&utm_medium=referral`
- adding a photo to a board reports a download through `POST /api/references/track`

Each generated direction has one moodboard, stored in the guest state under `directions.boards`: up to 12 photos, each with a note and a small or big size. Like revisions, boards reset when new directions are made. Tiles are rearranged with buttons rather than drag and drop, so it works the same with a keyboard, a screen reader and on a phone.

**Download PNG** draws the board on a canvas in the browser (`src/features/moodboard/export-board.ts`), so no server or library is involved. The image has the title, palette, photos in board order and size, notes, and the photographer credits Unsplash asks for. Photos are loaded with `crossOrigin="anonymous"`. Without it the browser would refuse to export a canvas holding images from another site. A photo that can't load becomes a labelled placeholder, and the status line counts it.

## Link previews

Pages get Open Graph images from `opengraph-image.tsx` files, built at build time with `next/og`. `metadataBase` in `src/app/layout.tsx` turns their paths into full URLs: Vercel's `VERCEL_PROJECT_PRODUCTION_URL` when deployed, localhost otherwise. Generated directions are stored only in the visitor's browser, so the server can't draw them and their links use a general preview.

## Styling

- Style components with Tailwind utility classes in their markup. There are no per-component CSS files.
- `src/app/globals.css` holds the Tailwind `@theme` (colors, fonts, the single `md` breakpoint, animations), the `bg-ruled`, `highlight-sweep`, `text-label` and `text-action` utilities and a few base styles. Nothing else.
- Logo and brand rules are in [brand.md](brand.md); animation rules and tokens are in [motion.md](motion.md).
- Use token classes such as `bg-ink`, `text-muted` and `font-label` instead of raw hex values. Add a token to the `@theme` block when a new color is needed.
- Mobile first: unprefixed classes are the mobile design, `md:` adds the desktop design from 701px, and `max-md:` targets mobile only.
