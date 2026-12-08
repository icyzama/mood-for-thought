# Mood for Thought

**Mood for Thought** turns a rough idea into a creative direction. It's made for students and creators: design students, content creators and first-time founders. Type a messy brief and get three distinct directions to compare, refine and grow into a moodboard of real photos.

## How it works

1. **Brief:** type a rough idea. A live mood preview reacts as you type, and AI turns the idea into a structured brief.
2. **Directions:** get three directions, each with a title, mood, palette, type style, visual approach and a reason it works.
3. **Refine:** describe a change and get a new version. Earlier versions stay, so you can go back.
4. **Moodboard:** search Unsplash for real photos that fit the direction, add notes and arrange the board. Photographer credits come from Unsplash.

Everything works without an account. Your work is kept in this browser. Accounts for saving projects across devices are planned.

## Design

[View the desktop and mobile designs in Figma](https://www.figma.com/design/5CgZXZnxcYGYLq6WKKixxS)

The clickable prototype covers the brief, brief confirmation, direction choices, direction detail, sign-in-to-save flow, and Projects screen in desktop and mobile layouts. The bakery brief shown in the screens is example content.

## Tech stack

| Layer                       | Technology                                      |
| --------------------------- | ----------------------------------------------- |
| Responsive web app          | Next.js, React, TypeScript                      |
| Styling                     | Tailwind CSS 4 with the project's design tokens |
| Server API                  | Next.js Route Handlers                          |
| AI direction generation     | OpenAI Responses API with Structured Outputs    |
| Reference photos            | Unsplash API                                    |
| Accounts and saved projects | Supabase Auth and Postgres (planned)            |
| Deployment                  | Vercel                                          |

## Status

Built: the landing page, brief entry with AI structuring, three AI directions, refinement with version history, the Unsplash reference finder and the moodboard. Sample directions are available without a key. Not yet built: accounts and saved projects (Supabase), which wait on a Supabase project.

## Run locally

Install Node.js 20.9 or newer, then in the project folder:

```bash
npm install
cp .env.example .env.local   # then add your API keys
npm run dev                  # http://localhost:3000
```

| Command                | What it does                              |
| ---------------------- | ----------------------------------------- |
| `npm run dev`          | Start the development server              |
| `npm run build`        | Create a production build                 |
| `npm run lint`         | Check code with ESLint                    |
| `npm run typecheck`    | Generate route types and check TypeScript |
| `npm run format`       | Format files with Prettier                |
| `npm run format:check` | Check formatting without changing files   |

Every pull request runs lint, typecheck, format check and build in GitHub Actions.

### AI setup

The brief step calls OpenAI from a server route, so the key never reaches the browser. Put `OPENAI_API_KEY` in `.env.local` (and in the Vercel project settings for deployments). Without a key the app still runs: the brief step shows a friendly message and the sample directions stay available. For the reference finder, add `UNSPLASH_ACCESS_KEY` too; without it, photo search shows a message and everything else still works. The models default to `gpt-6-luna` for briefs and `gpt-6.2-sol` for directions, and can be changed with the variables listed in `.env.example`.

### Guest data

Guests have no account and no database rows. Their brief, its structured version, the generated directions, refinements and moodboards are saved in the browser's localStorage under `mood-for-thought:guest`, with a `version` number. If the stored data has an unknown version or fails validation, it is discarded and the guest starts fresh.

## Styling

Components are styled with Tailwind CSS utility classes. The design tokens live in the `@theme` block of `src/app/globals.css`, so the brand colors and fonts are available as classes such as `bg-ink`, `text-muted`, `bg-yellow`, `font-heading` and `font-label`. Fonts load through `next/font` in `src/app/layout.tsx`. The font pairings a direction can suggest load the same way, from `src/features/directions/type-pairings.ts`, and only when shown.

There is one breakpoint. Classes are mobile first, and `md:` applies from 701px up (`max-md:` targets mobile only).

## Build guide

- [File structure](docs/file-structure.md): where to put screens, features, shared code, assets, and migrations.
- [Architecture](docs/architecture.md): user flow, system boundaries, data model, and implementation order.
- [Brand](docs/brand.md): the Mood Sticker logo, its moods, icons and colors.
- [Motion](docs/motion.md): animation rules and tokens.
