# Mood for Thought

**Mood for Thought** is an AI-assisted creative direction and visual inspiration app for branding designers. It helps turn a rough brief into several distinct directions that a designer can compare, refine, and develop into a moodboard.

## How it works

1. Enter a branding idea or creative brief.
2. Explore three suggested directions, each with a rationale, mood, palette, typography style, and visual approach.
3. Choose a direction and refine it with feedback.
4. Gather references and assets in a moodboard.

Visitors can explore an idea before signing in. An account is needed to save projects and continue on another device.

## Design

[View the desktop and mobile designs in Figma](https://www.figma.com/design/5CgZXZnxcYGYLq6WKKixxS)

The clickable prototype covers the brief, brief confirmation, direction choices, direction detail, sign-in-to-save flow, and Projects screen in desktop and mobile layouts. The bakery brief shown in the screens is example content.

## Planned tech stack

| Layer                          | Technology                                      |
| ------------------------------ | ----------------------------------------------- |
| Responsive web app             | Next.js, React, TypeScript                      |
| Styling                        | Tailwind CSS 4 with the project's design tokens |
| Server API                     | Next.js Route Handlers                          |
| AI direction generation        | OpenAI Responses API with Structured Outputs    |
| Accounts, projects, and images | Supabase Auth, Postgres, and Storage            |
| Deployment                     | Vercel                                          |

## Status

The landing page, brief entry, sample directions and direction detail are built. Briefs are structured by AI (OpenAI) and kept in the browser for guests. AI-generated directions, references, moodboards and accounts are in progress.

## Run locally

Install Node.js 20.9 or newer, then in the project folder:

```bash
npm install
cp .env.example .env.local   # then add your OPENAI_API_KEY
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

The brief step calls OpenAI from a server route, so the key never reaches the browser. Put `OPENAI_API_KEY` in `.env.local` (and in the Vercel project settings for deployments). Without a key the app still runs: the brief step shows a friendly message and the sample directions stay available. The models default to `gpt-6-luna` for briefs and `gpt-6.2-sol` for directions, and can be changed with the variables listed in `.env.example`.

### Guest data

Guests have no account and no database rows. Their brief and its structured version are saved in the browser's localStorage under `mood-for-thought:guest`, with a `version` number. If the stored data has an unknown version or fails validation, it is discarded and the guest starts fresh.

## Styling

Components are styled with Tailwind CSS utility classes. The design tokens live in the `@theme` block of `src/app/globals.css`, so the brand colors and fonts are available as classes such as `bg-ink`, `text-muted`, `bg-yellow`, `font-heading` and `font-label`. Fonts load through `next/font` in `src/app/layout.tsx`. The font pairings a direction can suggest load the same way, from `src/features/directions/type-pairings.ts`, and only when shown.

There is one breakpoint. Classes are mobile first, and `md:` applies from 701px up (`max-md:` targets mobile only).

## Build guide

- [File structure](docs/file-structure.md): where to put screens, features, shared code, assets, and migrations.
- [Architecture](docs/architecture.md): user flow, system boundaries, data model, and implementation order.
