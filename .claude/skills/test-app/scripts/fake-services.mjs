// Stand-ins for OpenAI and Unsplash, so the app can be tested without keys or cost.
// How to use it: see ../SKILL.md. Only listens on this computer.
import { readFileSync } from "node:fs";
import http from "node:http";

let mode = "valid";
let refines = 0;
const downloads = [];
let calls = 0;
let delay = 0;

const brief = {
  projectName: "Night Owl Coffee",
  summary: "A late-night coffee cart brand for students.",
  projectTypes: ["Branding"],
  audience: "University students",
  feelings: ["cozy", "electric"],
  mustHave: [],
  avoid: ["brown"],
  openQuestions: [],
};

function direction(i, theme) {
  return {
    title: ["Midnight Oil", "Neon Grind", "Quiet Study Hall"][i],
    theme,
    mood: "Cozy / Electric",
    headline: ["stay", "up", "late"].slice(0, 2 + (i % 2)),
    description: "A direction for students who do their best thinking after dark.",
    subtitle: "A coffee cart that keeps the night going.",
    mobileSubtitle: "Coffee that keeps the night going.",
    paletteMood: "Dark / Glowing / Warm",
    palette: [
      [
        { name: "Midnight blue", hex: "#1B2A4A", role: "primary" },
        { name: "Neon pink", hex: "#FF4FA3", role: "accent" },
        { name: "Paper white", hex: "#FAF7F0", role: "background" },
        { name: "Ink black", hex: "#111111", role: "text" },
      ],
      [
        { name: "Electric lime", hex: "#C6F04D", role: "primary" },
        { name: "Violet", hex: "#5B3CC4", role: "secondary" },
        { name: "Hot pink", hex: "#F45AA0", role: "accent" },
        { name: "Ink black", hex: "#171513", role: "text" },
      ],
      [
        { name: "Sage", hex: "#A9C6C0", role: "primary" },
        { name: "Oat", hex: "#E8DCC4", role: "background" },
        { name: "Terracotta", hex: "#D9643A", role: "accent" },
        { name: "Deep green", hex: "#2F4F3A", role: "text" },
      ],
    ][i],
    typePairing: ["poster-condensed", "retro-fun", "elegant-editorial"][i],
    typeTitle: "Condensed, glowing type",
    typeDescription: "Tall letters that read like a lit sign.",
    feeling: "The hum of a desk lamp at 2am and a cup that makes it feel possible.",
    shortFeeling: "Late, warm, wide awake.",
    guidance: "Dark backgrounds let the neon accent glow. Keep copy short like signage.",
    searchTerms: ["night cafe", "neon sign", "study desk lamp"],
  };
}

function answer(name, valid, dup) {
  if (name === "structured_brief") return valid ? brief : { projectName: "" };
  if (name === "refined_direction") {
    refines += 1;
    const d = {
      ...direction(0, "pink"),
      title: `Midnight Oil ${refines + 1}`,
      mood: "Bold / Loud",
      headline: ["louder", "now"],
    };
    d.palette = d.palette.map((c, i) => (i === 0 ? { ...c, name: "Hot red", hex: "#E0312B" } : c));
    return valid ? d : { title: "" };
  }
  const themes = dup ? ["pink", "pink", "green"] : ["green", "pink", "yellow"];
  const directions = [0, 1, 2].map((i) => direction(i, themes[i]));
  return valid ? { directions } : { directions: directions.slice(0, 2) };
}

http
  .createServer((req, res) => {
    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", () => {
      if (req.url === "/__mode") {
        ({ mode, delay = 0 } = JSON.parse(raw));
        calls = 0;
        return res.end("ok");
      }
      // The page audit script, so it can be loaded into a page under test.
      if (req.url.startsWith("/audit.js")) {
        res.setHeader("content-type", "text/javascript");
        return res.end(readFileSync(new URL("./audit.js", import.meta.url)));
      }
      if (req.url === "/__calls") return res.end(String(calls));
      // Fake Unsplash: search, images and download tracking.
      if (req.url === "/__downloads") return res.end(JSON.stringify(downloads));
      if (req.url.startsWith("/img/")) {
        const n = Number(req.url.slice(5).split(".")[0]) || 0;
        const colors = ["#f45aa0", "#51c59d", "#f7c945", "#3863db", "#1b2a4a", "#e0312b"];
        res.setHeader("content-type", "image/svg+xml");
        // Photo 1 has no CORS header on purpose, to test a photo that can't be exported.
        if (n !== 1) res.setHeader("access-control-allow-origin", "*");
        return res.end(
          `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="${colors[n % 6]}"/><text x="40" y="560" font-size="120" font-family="sans-serif" fill="#fff">#${n}</text></svg>`,
        );
      }
      if (req.url.startsWith("/search/photos")) {
        if (req.headers.authorization !== "Client-ID fake") {
          res.statusCode = 401;
          return res.end("{}");
        }
        if (mode === "unsplash-down") {
          res.statusCode = 500;
          return res.end("{}");
        }
        const q = new URL(req.url, "http://x").searchParams;
        const page = Number(q.get("page"));
        const query = q.get("query");
        const results =
          query === "nothing"
            ? []
            : Array.from({ length: 12 }, (_, i) => {
                const n = (page - 1) * 12 + i;
                return {
                  id: "ph" + n,
                  width: 800,
                  height: 600,
                  color: "#336699",
                  description: null,
                  alt_description: `${query} photo ${n}`,
                  urls: {
                    small: `http://localhost:4010/img/${n}.svg`,
                    regular: `http://localhost:4010/img/${n}.svg`,
                  },
                  links: { html: `https://unsplash.com/photos/ph${n}` },
                  user: {
                    name: "Test Photographer " + n,
                    links: { html: "https://unsplash.com/@tester" + n },
                  },
                };
              });
        return setTimeout(() => {
          res.setHeader("content-type", "application/json");
          res.end(JSON.stringify({ total: 30, total_pages: query === "nothing" ? 0 : 3, results }));
        }, delay);
      }
      const dl = req.url.match(new RegExp("^/photos/([^/]+)/download"));
      if (dl) {
        downloads.push(dl[1]);
        return res.end('{"url":"x"}');
      }
      calls++;
      const body = JSON.parse(raw);
      const name = body.text?.format?.name;
      const valid =
        mode === "valid" || mode === "dup-themes" || (mode === "invalid-then-valid" && calls > 1);
      const out = answer(name, valid, mode === "dup-themes");
      if (name === "refined_direction" && raw.includes("Direction to mix in"))
        out.title = "Mixed Blend";
      const text = JSON.stringify(out);
      setTimeout(() => {
        res.setHeader("content-type", "application/json");
        res.end(
          JSON.stringify({
            id: "resp_" + calls,
            object: "response",
            created_at: 0,
            status: "completed",
            model: body.model,
            output: [
              {
                type: "message",
                id: "msg_" + calls,
                role: "assistant",
                status: "completed",
                content: [{ type: "output_text", text, annotations: [] }],
              },
            ],
          }),
        );
      }, delay);
    });
  })
  .listen(4010, "localhost", () => console.log("Fake OpenAI and Unsplash on localhost:4010"));
