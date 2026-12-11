// Runs inside a page (or an iframe's document): returns a list of UI problems.
window.__audit = function (doc, mobile) {
  const win = doc.defaultView;
  const out = [];
  const vis = (el) => {
    const r = el.getBoundingClientRect();
    const s = win.getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none";
  };
  const name = (el) =>
    (
      el.getAttribute("aria-label") ||
      el.innerText ||
      el.getAttribute("title") ||
      el.value ||
      ""
    ).trim() ||
    (el.id && doc.querySelector(`label[for="${el.id}"]`)?.innerText.trim()) ||
    el.closest("label")?.innerText.trim() ||
    el.getAttribute("placeholder") ||
    "";
  const desc = (el) =>
    `${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""} "${name(el).slice(0, 40)}"`;

  if (doc.documentElement.scrollWidth > doc.documentElement.clientWidth + 1)
    out.push(
      `overflow-x: scroll ${doc.documentElement.scrollWidth} > ${doc.documentElement.clientWidth}`,
    );
  // Elements sticking out of the viewport on the right.
  [...doc.body.querySelectorAll("*")].forEach((el) => {
    const r = el.getBoundingClientRect();
    if (
      vis(el) &&
      r.right > doc.documentElement.clientWidth + 2 &&
      win.getComputedStyle(el).position !== "fixed"
    )
      out.push(`sticks out: ${desc(el)} right=${Math.round(r.right)}`);
  });

  const controls = [
    ...doc.querySelectorAll("a[href], button, input, textarea, select, [tabindex]"),
  ].filter(vis);
  controls.forEach((el) => {
    if (!name(el)) out.push(`no accessible name: ${el.outerHTML.slice(0, 80)}`);
    if (mobile) {
      const r = el.getBoundingClientRect();
      const inline =
        el.tagName === "A" && win.getComputedStyle(el).display === "inline" && el.closest("p");
      if (!inline && (r.height < 43.5 || r.width < 24))
        out.push(`small tap target ${Math.round(r.width)}x${Math.round(r.height)}: ${desc(el)}`);
    }
  });

  const ids = [...doc.querySelectorAll("[id]")].map((e) => e.id);
  ids.filter((id, i) => ids.indexOf(id) !== i).forEach((id) => out.push(`duplicate id: ${id}`));

  let last = 0;
  [...doc.querySelectorAll("h1,h2,h3,h4,h5,h6")].filter(vis).forEach((h) => {
    const level = +h.tagName[1];
    if (level > last + 1)
      out.push(`heading jump h${last}→h${level}: "${h.innerText.slice(0, 40)}"`);
    last = level;
  });
  const h1s = [...doc.querySelectorAll("h1")].filter(vis).length;
  if (h1s !== 1) out.push(`h1 count: ${h1s}`);

  doc.querySelectorAll("img").forEach((img) => {
    if (!img.hasAttribute("alt")) out.push(`img without alt: ${img.src.slice(-40)}`);
  });

  // Contrast of visible text against the nearest solid background.
  const rgb = (c) => (c.match(/[\d.]+/g) || []).map(Number);
  const lum = ([r, g, b]) => {
    const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const bg = (el) => {
    for (let e = el; e; e = e.parentElement) {
      const c = rgb(win.getComputedStyle(e).backgroundColor);
      if (c.length >= 3 && (c[3] === undefined || c[3] > 0.9)) return c;
      if (win.getComputedStyle(e).backgroundImage !== "none") return null;
    }
    return [255, 255, 255];
  };
  const seen = new Set();
  [...doc.body.querySelectorAll("*")].forEach((el) => {
    if (!vis(el) || ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()))
      return;
    const s = win.getComputedStyle(el);
    const b = bg(el);
    if (!b) return;
    const fg = rgb(s.color);
    const alpha = fg[3] ?? 1;
    const mixed = fg.slice(0, 3).map((v, i) => v * alpha + b[i] * (1 - alpha));
    const L1 = lum(mixed),
      L2 = lum(b);
    const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    const size = parseFloat(s.fontSize);
    const large = size >= 24 || (size >= 18.66 && +s.fontWeight >= 700);
    if (ratio < (large ? 3 : 4.5) && !el.closest("button:disabled,[disabled]")) {
      const key = `${s.color}|${b}`;
      if (!seen.has(key + el.innerText.slice(0, 15))) {
        seen.add(key + el.innerText.slice(0, 15));
        out.push(
          `contrast ${ratio.toFixed(2)}: "${el.innerText.trim().slice(0, 30)}" ${s.color} on rgb(${b})`,
        );
      }
    }
  });

  return out;
};

// Focuses each control and reports any that don't change visibly.
window.__focusCheck = function (doc) {
  const win = doc.defaultView;
  const out = [];
  const els = [...doc.querySelectorAll("a[href], button:not(:disabled), input, textarea")].filter(
    (e) => e.getBoundingClientRect().width > 0,
  );
  els.forEach((el) => {
    const before = win.getComputedStyle(el);
    const b = [
      before.outlineStyle,
      before.outlineWidth,
      before.boxShadow,
      before.borderColor,
      before.backgroundColor,
    ].join();
    el.focus({ focusVisible: true });
    const after = win.getComputedStyle(el);
    const a = [
      after.outlineStyle,
      after.outlineWidth,
      after.boxShadow,
      after.borderColor,
      after.backgroundColor,
    ].join();
    if (a === b) {
      out.push(
        `no focus style: ${el.tagName} "${(el.getAttribute("aria-label") || el.innerText).trim().slice(0, 30)}"`,
      );
    }
    el.blur();
  });
  return out;
};
