// Standardized interaction recordings and functional probes for Phase 0.
// Usage: node scripts/interact.mjs <task> <out_dir> <result_dir>
// Writes <result_dir>/interaction.webm (where applicable), interaction.json (step log), and step screenshots.
// Scripts are generic: they look for controls by accessible text, so a run that names its controls
// unusually may need a manual recording. Every step's outcome is logged; nothing is assumed.
import { createRequire } from "module";
import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";

const require = createRequire(import.meta.url);
const { chromium } = require("/opt/npm-tools/node_modules/playwright");
const [task, outDir, resultDir] = process.argv.slice(2);
fs.mkdirSync(resultDir, { recursive: true });
const entry = pathToFileURL(path.join(outDir, "index.html")).href;
const log = [];
const note = (step, ok, detail = "") => log.push({ step, ok, detail });

const browser = await chromium.launch();
const video = ["T1", "T3", "T5"].includes(task);
const ctx = await browser.newContext({
  viewport: { width: 1280, height: 800 },
  ...(video ? { recordVideo: { dir: resultDir, size: { width: 1280, height: 800 } } } : {}),
});
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", e => errors.push(String(e)));
await page.goto(entry, { waitUntil: "load" });
await page.waitForTimeout(1000);
// Baseline: mark every element that exists at load, so later checks can find layers the page adds (tours, dialogs, popovers).
await page.evaluate(() => document.querySelectorAll("*").forEach(e => e.setAttribute("data-eval-baseline", "")));

const activeInfo = () => page.evaluate(() => {
  const a = document.activeElement;
  if (!a || a === document.body) return "body";
  const name = (a.getAttribute("aria-label") || a.textContent || a.id || a.tagName).trim().replace(/\s+/g, " ").slice(0, 60);
  return `${a.tagName.toLowerCase()}${a.id ? "#" + a.id : ""} "${name}"`;
});
async function clickByText(re, label) {
  const loc = page.getByRole("button", { name: re }).or(page.getByRole("link", { name: re }));
  const n = await loc.count();
  for (let i = 0; i < n; i++) {
    const el = loc.nth(i);
    const txt = ((await el.textContent()) || "").trim();
    if (/skip to|skip navigation/i.test(txt)) continue; // skip links are not demo controls
    try {
      if (!(await el.isVisible())) continue;
      await el.scrollIntoViewIfNeeded({ timeout: 3000 });
      await el.click({ timeout: 3000 });
      note(label, true, `clicked "${txt.slice(0, 40)}"`);
      await page.waitForTimeout(700);
      return true;
    } catch (e) {
      note(`${label} (attempt failed)`, false, `"${txt.slice(0, 40)}": ${String(e).split("\n")[0].slice(0, 120)}`);
    }
  }
  note(label, false, `no visible control matching ${re}`);
  return false;
}
async function shot(name) { await page.screenshot({ path: path.join(resultDir, `step-${name}.png`) }); }

const runId = path.basename(path.dirname(path.resolve(outDir)));
const t1map = (() => { try { return JSON.parse(fs.readFileSync(new URL("../phase0/t1-controls.json", import.meta.url)))[runId]; } catch { return null; } })();
async function clickSel(sel, label) {
  if (!sel) { note(label, false, "no such control on this page"); return false; }
  const el = page.locator(sel).filter({ visible: true }).first();
  try {
    await el.scrollIntoViewIfNeeded({ timeout: 3000 });
    const txt = ((await el.textContent()) || (await el.getAttribute("aria-label")) || "").trim().slice(0, 40);
    await el.click({ timeout: 3000 });
    note(label, true, `clicked ${sel} "${txt}"`);
    await page.waitForTimeout(700);
    return true;
  } catch (e) { note(label, false, `${sel}: ${String(e).split("\n")[0].slice(0, 100)}`); return false; }
}
if (task === "T1" && t1map) {
  note("control map", true, JSON.stringify(t1map));
  if (t1map.reveal) {
    // Visitor path: scroll the demo section into view (for tours that start themselves when seen).
    await page.locator(t1map.reveal).first().scrollIntoViewIfNeeded().catch(() => {});
    await page.waitForTimeout(1500);
    note("reveal demo by scrolling", true, t1map.reveal);
  }
  if (t1map.start) await clickSel(t1map.start, "start demo");
  else await page.locator(t1map.next).first().scrollIntoViewIfNeeded().catch(() => {});
  await shot("00-start");
  // Standard sequence: Next x2, Back, then Next to the end, replay, then close mid-tour.
  await clickSel(t1map.next, "next 1"); await shot("01-next");
  await clickSel(t1map.next, "next 2"); await shot("02-next");
  await clickSel(t1map.back, "back"); await shot("03-back");
  for (let i = 3; i <= 10; i++) {
    const nx = page.locator(t1map.next).filter({ visible: true }).first();
    if (!(await nx.count()) || !(await nx.isEnabled().catch(() => false))) { note(`next ${i}`, true, "no further Next: end of tour"); break; }
    const ok = await clickSel(t1map.next, `next ${i}`);
    await shot(`${String(i + 1).padStart(2, "0")}-next`);
    if (!ok) break;
  }
  if (t1map.replay) await clickSel(t1map.replay, "replay");
  else if (t1map.start) await clickSel(t1map.start, "restart (no replay control; start reused)");
  await shot("20-replay");
  await clickSel(t1map.next, "next after replay");
  await clickSel(t1map.close, "close mid-tour");
  await shot("21-closed");
}
if (task === "T1" && !t1map) {
  await shot("00-load");
  await clickByText(/start|try|play|run|take the tour|see it|demo/i, "start demo (if a start control exists)");
  for (let i = 1; i <= 6; i++) {
    const ok = await clickByText(/^\s*next|continue/i, `next ${i}`);
    await shot(`0${i}-next`);
    if (!ok) break;
  }
  await clickByText(/back|previous|prev/i, "back");
  await shot("08-back");
  const closed = await clickByText(/close|done|end|finish|skip|exit|×|✕/i, "close");
  if (!closed) { await page.keyboard.press("Escape"); note("escape as close", true); }
  await shot("09-closed");
  await clickByText(/replay|restart|again/i, "replay (if offered)");
}

if (task === "T3") {
  await shot("00-load");
  let found = false;
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press("Tab");
    const a = await activeInfo();
    if (/tour|guide|how.*publish|show me|walkthrough|help/i.test(a)) { note("tab to start control", true, `${i + 1} tabs: ${a}`); found = true; break; }
  }
  if (!found) note("tab to start control", false, "no tour start control reached by keyboard in 40 tabs");
  else {
    await page.keyboard.press("Enter");
    await page.waitForTimeout(800);
    note("focus after start", true, await activeInfo());
    await shot("01-started");
    for (let step = 2; step <= 5; step++) {
      let moved = false, finished = false;
      for (let i = 0; i < 8; i++) {
        const a = await activeInfo();
        if (/next|continue/i.test(a)) { await page.keyboard.press("Enter"); moved = true; break; }
        if (/finish|done|got it|end tour/i.test(a)) { await page.keyboard.press("Enter"); moved = true; finished = true; break; }
        await page.keyboard.press("Tab");
      }
      await page.waitForTimeout(800);
      note(`keyboard advance ${step}${finished ? " (finish)" : ""}`, moved, await activeInfo());
      await shot(`0${step}-step`);
      if (!moved || finished) break;
    }
    // Escape test: restart the tour from the keyboard-focused start control if it is closed, then press Escape mid-tour
    // A tour counts as open when a non-baseline element is visible and either has a dialog-like role,
    // is an open <dialog>, or is positioned fixed/absolute with a meaningful size. This does not depend on ARIA roles.
    const visibleTour = () => page.evaluate(() => Array.from(document.querySelectorAll("body *:not([data-eval-baseline])")).filter(e => {
      const cs = getComputedStyle(e), r = e.getBoundingClientRect();
      if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity) === 0 || r.width < 120 || r.height < 60) return false;
      const role = e.getAttribute("role") || "";
      return /dialog/.test(role) || (e.tagName === "DIALOG" && e.open) || ((cs.position === "fixed" || cs.position === "absolute") && /\S/.test(e.textContent || ""));
    }).length);
    if ((await visibleTour()) === 0) {
      const a = await activeInfo();
      if (/tour|guide|how.*publish|show me|walkthrough|help/i.test(a)) { await page.keyboard.press("Enter"); await page.waitForTimeout(800); note("restart for Escape test", (await visibleTour()) > 0, a); }
      else note("restart for Escape test", false, `focus after finishing is on ${a}, not the start control`);
    }
    await page.keyboard.press("Escape");
    await page.waitForTimeout(600);
    const openLayers = await visibleTour();
    note("escape dismisses", openLayers === 0, `visible tour layers after Escape: ${openLayers}; focus: ${await activeInfo()}`);
    await shot("06-after-escape");
  }
  // host still usable
  const filter = page.locator("#filterOpen");
  if (await filter.count()) { await filter.click(); const filtered = await page.evaluate(() => document.querySelector(".schedule").classList.contains("is-filtered")); note("host filter still works", filtered); await filter.click(); }
  const pub = page.locator("#publishBtn");
  if (await pub.count()) { await pub.click(); await page.waitForTimeout(400); const t = await page.locator("#toast").textContent(); note("host publish still works", /published/i.test(t || ""), t || ""); }
  await shot("07-host");
}

if (task === "T5") {
  await shot("00-load");
  const target = page.getByText(/Westport/).first();
  if (await target.count()) {
    await target.scrollIntoViewIfNeeded(); await target.click(); await page.waitForTimeout(900);
    note("drill into Westport", true); await shot("01-drill");
    await page.mouse.wheel(0, 900); await page.waitForTimeout(700); await shot("02-scroll");
  } else note("drill into Westport", false, "location name not found");
}

if (task === "T7") {
  for (const w of [360, 1280]) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(resultDir, `form-${w}.png`), fullPage: true });
  }
  await page.setViewportSize({ width: 1280, height: 900 });
  const sel = page.locator("select[name*=zone i], select[id*=zone i], input[name*=zone i]");
  note("time zone control present", (await sel.count()) > 0, await sel.count() ? await sel.first().evaluate(e => `${e.tagName} name=${e.name} value=${e.value}`) : "");
  await page.getByRole("button", { name: /save/i }).click();
  await page.waitForTimeout(500);
  await page.evaluate(() => { const d = document.querySelector("details"); if (d) d.open = true; });
  const payload = await page.locator("#payload").textContent().catch(() => null);
  note("payload after submit", !!payload && /zone/i.test(payload), (payload || "").replace(/\s+/g, " ").slice(0, 300));
  await page.screenshot({ path: path.join(resultDir, "submitted-1280.png"), fullPage: true });
}

note("page errors", errors.length === 0, errors.join(" | ").slice(0, 500));
await ctx.close();
await browser.close();
if (video) {
  const webm = fs.readdirSync(resultDir).filter(f => f.endsWith(".webm") && f !== "interaction.webm");
  if (webm.length) fs.renameSync(path.join(resultDir, webm[0]), path.join(resultDir, "interaction.webm"));
}
fs.writeFileSync(path.join(resultDir, "interaction.json"), JSON.stringify(log, null, 2));
console.log(JSON.stringify({ task, steps: log.length, failed: log.filter(l => !l.ok).map(l => l.step) }));
