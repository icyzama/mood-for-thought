---
name: test-app
description: How to run and test Mood for Thought with fake OpenAI and Unsplash services, without keys or cost. Use when checking a change in the browser, testing the AI or photo search, or auditing layout, contrast and accessibility.
---

# Test the app

Run these from the project folder, in Git Bash.

## Start

```bash
npm run build
node .claude/skills/test-app/scripts/fake-services.mjs   # keep running, port 4010

# in a second terminal
OPENAI_API_KEY=fake OPENAI_BASE_URL=http://localhost:4010/v1 \
UNSPLASH_ACCESS_KEY=fake UNSPLASH_API_URL=http://localhost:4010 \
PORT=3100 npm start                                      # http://localhost:3100
```

These values override `.env.local`, so real keys are never used. Rebuild and restart after a code change.

The fakes prove the app's own code works. They don't prove that a real provider accepts the request, so say which one was tested.

To stop both servers, in PowerShell:

```powershell
4010, 3100 | % { Get-NetTCPConnection -LocalPort $_ -State Listen -EA SilentlyContinue | % { Stop-Process -Id $_.OwningProcess } }
```

## Make the fakes misbehave

```bash
curl -X POST localhost:4010/__mode -d '{"mode":"invalid","delay":3000}'
```

| Mode                 | What happens                                        |
| -------------------- | --------------------------------------------------- |
| `valid`              | Normal answers (the default)                        |
| `invalid`            | Every AI answer is malformed                        |
| `invalid-then-valid` | The first answer is malformed, so the retry is used |
| `dup-themes`         | Two directions share a card color                   |
| `unsplash-down`      | Photo search fails (AI answers are malformed too)   |

`delay` slows answers down, in milliseconds, to see loading states. Searching photos for `nothing` gives no results. Photo 1 has no CORS header, so it can't be drawn on a canvas.

## Audit a page

Paste into the browser console on the page under test. It checks overflow, tap targets, names, headings and contrast at both sizes:

```js
await new Promise((done, fail) => {
  const script = document.createElement("script");
  script.src = "http://localhost:4010/audit.js";
  script.onload = done;
  script.onerror = fail;
  document.head.append(script);
});
for (const width of [1440, 375]) {
  const frame = document.createElement("iframe");
  frame.src = location.pathname;
  frame.style.cssText = `position:fixed;inset:0;width:${width}px;height:900px;opacity:0`;
  document.body.append(frame);
  await new Promise((done) => (frame.onload = done));
  await new Promise((done) => setTimeout(done, 1800));
  console.log(width, window.__audit(frame.contentDocument, width < 701));
  frame.remove();
}
```

`window.__focusCheck(document)` lists controls with no visible focus style.

Two results are known and harmless:

- The disabled "Save project" button is a small tap target on phones.
- Moodboard palette dots fail contrast because of hidden screen-reader text.

## Also look at it

The audit can't judge looks, so view the page at 1440px and 375px. Check the empty, loading and error states, and reduced motion if anything moves.

When automating Chrome, don't read the clipboard from page code. It opens a permission prompt that freezes the tab. Replace `navigator.clipboard` with a stand-in and check what was written.
