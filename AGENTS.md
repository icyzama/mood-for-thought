<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project rules

- Explain changes and important decisions in clear language so the project owner can learn from the work.
- Follow the approved Figma designs and support both desktop and mobile layouts. Check the relevant design before implementing a screen.
- Keep components and code readable. Avoid adding dependencies unless they are needed for the task.
- For each requested change, create a branch from an up-to-date main branch, make and verify the changes, commit them, push the branch, and open a pull request targeting main. Describe the changes and verification in the pull request. Keep main free of direct work; do not merge the pull request unless the user asks.
- When a bug is found, check for an existing GitHub issue first. If none exists, create an issue in this repository describing the problem, steps to reproduce, expected and actual behavior, and any relevant evidence. Avoid duplicate issues. If GitHub access is unavailable, tell the user and provide the issue details.
- Give each change its own issue and branch, with one commit per change.
- Use the `icyzama` GitHub account. The repo is public: never commit, print or ask for API keys. The owner adds them.
- Style with Tailwind classes and the tokens in `src/app/globals.css`.
- Update the docs in the same pull request when behavior changes.

## Skills

Step-by-step guides for repeated work. Read the matching one before starting.

| Guide                                                     | Use it when                                         |
| --------------------------------------------------------- | --------------------------------------------------- |
| [make-change](.claude/skills/make-change/SKILL.md)        | Making any change, opening a PR or merging          |
| [test-app](.claude/skills/test-app/SKILL.md)              | Running or testing the app without keys             |
| [change-ai-data](.claude/skills/change-ai-data/SKILL.md)  | Changing AI prompts, schemas, routes or saved data  |
| [design-screen](.claude/skills/design-screen/SKILL.md)    | Building or restyling anything visible              |

## Docs

- [README.md](README.md): what the app does, and setup.
- [docs/architecture.md](docs/architecture.md): product flow, system boundaries and what's left to build.
- [docs/file-structure.md](docs/file-structure.md): where code goes, and how each feature works.
- [docs/brand.md](docs/brand.md) and [docs/motion.md](docs/motion.md): look and animation.
