# File structure

The responsive Next.js app follows this layout. Empty folders are placeholders for features that are not built yet.

```text
mood-for-thought/
├── docs/                       Product and implementation decisions
├── public/                     Static files served as-is (empty for now)
├── src/
│   ├── app/                    Next.js pages, layouts, and server routes
│   ├── components/brand/       The Mood Sticker logo and wordmark (see brand.md)
│   ├── components/ui/          Shared controls such as the site header and footer
│   ├── features/
│   │   ├── landing/             Landing page view
│   │   ├── auth/                Sign-in and save gate
│   │   ├── briefs/              Idea entry, the shared brief schema and summary
│   │   ├── guest/               Versioned localStorage store for guests
│   │   ├── directions/          Direction cards, detail, and refinement
│   │   ├── references/          Asset search and source/license display
│   │   ├── moodboards/          Moodboard editing and presentation
│   │   └── projects/            Saved projects and project navigation
│   ├── lib/
│   │   ├── ai/                  Server-only OpenAI client, prompts and validation
│   │   └── supabase/            Client/server setup and data access
│   └── types/                  Types shared across features
└── supabase/migrations/         Versioned SQL schema and RLS policies
```

## Suggested routes

Create these routes when you build the corresponding feature. The exact URLs can evolve as the Figma flow is implemented.

| Route                              | Purpose                                    |
| ---------------------------------- | ------------------------------------------ |
| `/`                                | Landing page and start of a new brief      |
| `/create`                          | Enter and confirm a branding brief         |
| `/create/directions`               | Compare three generated directions         |
| `/create/directions/[directionId]` | Inspect and refine one direction           |
| `/create/moodboard`                | Collect references and arrange a board     |
| `/projects`                        | List saved projects; requires sign-in      |
| `/projects/[projectId]`            | Resume a saved project; requires ownership |
| `/auth/callback`                   | Complete the chosen Supabase sign-in flow  |
| `POST /api/briefs/structure`       | Turn a rough brief into a structured one   |
| `POST /api/directions`             | Three directions for a structured brief    |
| `POST /api/directions/refine`      | A new version of one direction from notes  |

Keep page files in `src/app` thin. Put the feature's forms, state, validation, and view components under its `src/features` folder. Use `src/components/ui` only for genuinely shared controls. Keep secrets, AI calls, and trusted asset-source requests on the server.

## AI responses

Every AI call goes through `generateStructured` in `src/lib/ai/openai.ts`. It sends a zod schema to OpenAI as the Structured Outputs format, validates the answer against the same schema on the server, retries once if the answer is invalid, and otherwise throws an `AiError` that routes turn into a clear message. OpenAI rejects `minLength`/`maxLength`, so string limits are written as zod refinements (see `text()` in `brief-schema.ts`): the server still checks them, but they are left out of the schema sent to the model.

### Refinement

On a generated direction's page, the visitor describes a change and `POST /api/directions/refine` returns a full new version of that direction (`src/lib/ai/refine-direction.ts`). Versions are never overwritten: they are stored in the guest state under `directions.revisions`, keyed by direction id, with `current` pointing at the version on show (0 is the original). The newest eight refinements are kept. Because the history lives inside `directions`, generating new directions starts a fresh history, and an answer that arrives after the visitor made new directions is dropped. Sample directions keep the local note instead, since there is no brief to refine against.

## Styling

- Style components with Tailwind utility classes in their markup. There are no per-component CSS files.
- `src/app/globals.css` holds the Tailwind `@theme` (colors, fonts, the single `md` breakpoint, animations), the `bg-ruled` and `highlight-sweep` utilities and a few base styles. Nothing else.
- Logo and brand rules are in [brand.md](brand.md); animation rules and tokens are in [motion.md](motion.md).
- Use token classes such as `bg-ink`, `text-muted` and `font-label` instead of raw hex values. Add a token to the `@theme` block when a new color is needed.
- Mobile first: unprefixed classes are the mobile design, `md:` adds the desktop design from 701px, and `max-md:` targets mobile only.
