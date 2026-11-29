# File structure

The responsive Next.js app follows this layout. Empty folders are placeholders for features that are not built yet.

```text
mood-for-thought/
├── docs/                       Product and implementation decisions
├── public/images/              Static images owned by the app
├── src/
│   ├── app/                    Next.js pages, layouts, and server routes
│   ├── components/ui/          Shared controls such as the site header and footer
│   ├── features/
│   │   ├── landing/             Landing page view
│   │   ├── auth/                Sign-in and save gate
│   │   ├── briefs/              Idea entry and brief confirmation
│   │   ├── directions/          Direction cards, detail, and refinement
│   │   ├── references/          Asset search and source/license display
│   │   ├── moodboards/          Moodboard editing and presentation
│   │   └── projects/            Saved projects and project navigation
│   ├── lib/
│   │   ├── ai/                  Server-only prompts and response schemas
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

Keep page files in `src/app` thin. Put the feature's forms, state, validation, and view components under its `src/features` folder. Use `src/components/ui` only for genuinely shared controls. Keep secrets, AI calls, and trusted asset-source requests on the server.

## Styling

- Style components with Tailwind utility classes in their markup. There are no per-component CSS files.
- `src/app/globals.css` holds the Tailwind `@theme` (colors, fonts, the single `md` breakpoint, animations), the `bg-ruled` page background and a few base styles. Nothing else.
- Use token classes such as `bg-ink`, `text-muted` and `font-label` instead of raw hex values. Add a token to the `@theme` block when a new color is needed.
- Mobile first: unprefixed classes are the mobile design, `md:` adds the desktop design from 701px, and `max-md:` targets mobile only.
