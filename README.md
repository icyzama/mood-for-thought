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

| Layer                          | Technology                                   |
| ------------------------------ | -------------------------------------------- |
| Responsive web app             | Next.js, React, TypeScript                   |
| Styling                        | Tailwind CSS                                 |
| Server API                     | Next.js Route Handlers                       |
| AI direction generation        | OpenAI Responses API with Structured Outputs |
| Accounts, projects, and images | Supabase Auth, Postgres, and Storage         |
| Deployment                     | Vercel                                       |

## Status

Design prototype complete. A minimal Next.js starter is ready for application development.

## Run locally

Install Node.js, then run `npm install` and `npm run dev` in the project folder. Open http://localhost:3000 in your browser. The landing page starts in `src/app/page.tsx`.

## Build guide

- [File structure](docs/file-structure.md): where to put screens, features, shared code, assets, and migrations.
- [Architecture](docs/architecture.md): user flow, system boundaries, data model, and implementation order.
