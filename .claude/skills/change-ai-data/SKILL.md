---
name: change-ai-data
description: Rules for changing AI prompts, schemas, API routes or saved guest data in Mood for Thought. Use when adding a field to a brief or direction, editing a prompt, changing the AI provider or model, or touching localStorage.
---

# Change AI or saved data

One zod schema is shared by the AI, the API route and the browser. A change in one place reaches all three. Background: [file-structure.md](../../../docs/file-structure.md).

## Where things are

| What                      | File                                          |
| ------------------------- | --------------------------------------------- |
| Brief schema              | `src/features/briefs/brief-schema.ts`         |
| Direction schema          | `src/features/directions/direction-schema.ts` |
| AI client, model settings | `src/lib/ai/openai.ts`                        |
| Prompts                   | The other files in `src/lib/ai/`              |
| Saved guest data          | `src/features/guest/guest-store.ts`           |

## Add a field to a direction

1. Add it to `generatedDirectionSchema` with a `.describe()`, which is what the AI reads.
   - Use `text(min, max)` for strings. OpenAI rejects `minLength` and `maxLength`.
   - It must be required there. Structured Outputs doesn't allow optional fields.
2. Make it `.optional()` in `directionSchema`. **If you skip this, visitors lose their saved work:** stored data that fails validation is thrown away.
3. Handle the missing case wherever it's shown.
4. Add it to `sample-directions.ts` and to `direction()` in `test-app/scripts/fake-services.mjs`.
5. Test a fresh direction, and an old saved one without the field.

Only raise `GUEST_STATE_VERSION` if old data truly can't be read, because that clears everyone's work. Prefer `.optional()` or `.default()`.

## Rules

- Every AI call goes through `generateStructured`. It validates, retries once, then throws an `AiError`.
- Keys stay on the server. Files in `src/lib/ai` and `src/lib/references` start with `import "server-only"`.
- Schema files must not import fonts or components, because server code imports them.
- Prompts treat the visitor's text as data, not instructions. Keep that line.
- The AI never supplies URLs, credits, licenses or ids. Photos and credits come from Unsplash.
- Save versions, don't overwrite. Check the data still belongs to the current brief before saving a late answer.
- Error messages shown to visitors are friendly and reveal nothing about the server.

## Change provider or model

This is settings only if the provider supports OpenAI's **Responses API** with JSON schema output. Set `OPENAI_BASE_URL` and the two model variables (see the README). Otherwise `openai.ts` needs rewriting, as its own issue.

Never type or print a real key. The owner adds keys to `.env.local` and Vercel.
