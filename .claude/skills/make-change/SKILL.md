---
name: make-change
description: How to take any change to Mood for Thought from request to pull request. Use when adding a feature, fixing a bug, editing docs, opening an issue or PR, or when asked to merge.
---

# Make a change

## 1. Start

1. Check `gh auth status`. The active account must be `icyzama`, which owns the repo. Other accounts on the machine may be read-only.
2. Find or create a GitHub issue. Use one issue per change, and don't open duplicates.
3. Branch from an up-to-date main: `git checkout main && git pull --ff-only && git checkout -b feat/short-name`. Use `fix/` or `docs/` where it fits.

Never branch from another open PR's branch. Deleting that branch on merge closes the second PR.

## 2. Build

- Read the matching guide first: [change-ai-data](../change-ai-data/SKILL.md) for AI or saved data, [design-screen](../design-screen/SKILL.md) for anything visible.
- This Next.js version differs from older ones. Read the guide in `node_modules/next/dist/docs/` before using an API.
- Update the docs in the same PR when behavior changes.

## 3. Check

```bash
npm run lint && npm run typecheck && npm run format:check && npm run build
```

Anything visible also needs [test-app](../test-app/SKILL.md), on desktop and phone sizes.

## 4. Commit and open the PR

- One commit per change, each one working. Say what changed and why. Use `Refs #N`, and `Fixes #N` on the last one.
- Push, then open a PR to `main` that lists what changed and what was actually tested. If something wasn't tested, say so.
- Never commit `.env.local` or a key. The repo is public.

## 5. Merge, only when the owner asks

For each PR, in order:

1. Wait until every check has finished, and stop if one didn't pass. Chain commands with `&&`, not `;`, so a failed check can't be skipped.
2. Check `gh pr view N --json mergeable`. `UNKNOWN` right after another merge means try again in a few seconds.
3. `gh pr merge N --merge --delete-branch`.
