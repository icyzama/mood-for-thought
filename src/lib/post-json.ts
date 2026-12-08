import type { z } from "zod";

export type PostResult<T> = { data: T } | { error: string };

/**
 * POSTs JSON to one of our API routes and checks the answer against `schema`.
 * Always resolves: either with the checked data, or with a message to show the visitor.
 */
export async function postJson<Schema extends z.ZodType>(
  url: string,
  body: unknown,
  schema: Schema,
  fallbackError: string,
): Promise<PostResult<z.infer<Schema>>> {
  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    return { error: "You seem to be offline. Check your connection and try again." };
  }

  const json: unknown = await response.json().catch(() => null);
  if (response.ok) {
    const parsed = schema.safeParse(json);
    if (parsed.success) return { data: parsed.data };
  }
  const message =
    json && typeof json === "object" && "error" in json && typeof json.error === "string"
      ? json.error
      : fallbackError;
  return { error: message };
}
