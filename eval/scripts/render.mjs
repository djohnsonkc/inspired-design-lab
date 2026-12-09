// Render a run's out/index.html at fixed widths, extract computed styles, run axe.
// Usage: node scripts/render.mjs <run_out_dir> <result_dir>
// Output: <result_dir>/shot-{360,768,1280}.png, styles.json, axe.json, console.json
// axe results are diagnostic only and never evidence of WCAG conformance.
import { createRequire } from "module";
import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const require = createRequire(import.meta.url);
const { chromium } = require("/opt/npm-tools/node_modules/playwright");
const here = path.dirname(fileURLToPath(import.meta.url));
const axeSource = fs.readFileSync(path.join(here, "..", "node_modules", "axe-core", "axe.min.js"), "utf8");

const [outDir, resultDir] = process.argv.slice(2);
if (!outDir || !resultDir) { console.error("usage: render.mjs <out_dir> <result_dir>"); process.exit(2); }
const entry = path.join(outDir, "index.html");
if (!fs.existsSync(entry)) { console.error("missing " + entry); process.exit(1); }
fs.mkdirSync(resultDir, { recursive: true });

const browser = await chromium.launch();
const consoleLog = [];
const widths = [360, 768, 1280];
let styles = null, axe = null, overflow = {};

for (const w of widths) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
  page.on("console", m => { if (["error", "warning"].includes(m.type())) consoleLog.push({ w, type: m.type(), text: m.text() }); });
  page.on("pageerror", e => consoleLog.push({ w, type: "pageerror", text: String(e) }));
  page.on("requestfailed", r => consoleLog.push({ w, type: "requestfailed", text: r.url() }));
  await page.goto(pathToFileURL(entry).href, { waitUntil: "load" });
  await page.waitForTimeout(1200);
  overflow[w] = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  await page.screenshot({ path: path.join(resultDir, `fold-${w}.png`), fullPage: false });
  await page.screenshot({ path: path.join(resultDir, `shot-${w}.png`), fullPage: true });

  if (w === 1280) {
    styles = await page.evaluate(() => {
      const fonts = {}, text = {}, bg = {}, radii = {}, shadows = {};
      const visible = el => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none"; };
      const all = Array.from(document.querySelectorAll("body *")).filter(visible);
      for (const el of all) {
        const cs = getComputedStyle(el);
        const hasText = Array.from(el.childNodes).some(n => n.nodeType === 3 && n.textContent.trim());
        if (hasText) {
          const fam = cs.fontFamily.split(",")[0].replace(/["']/g, "").trim();
          fonts[fam] = (fonts[fam] || 0) + 1;
          text[cs.color] = (text[cs.color] || 0) + 1;
        }
        if (cs.backgroundColor !== "rgba(0, 0, 0, 0)") bg[cs.backgroundColor] = (bg[cs.backgroundColor] || 0) + 1;
        if (cs.backgroundImage.includes("gradient")) bg["gradient"] = (bg["gradient"] || 0) + 1;
        if (cs.borderRadius !== "0px") radii[cs.borderRadius] = (radii[cs.borderRadius] || 0) + 1;
        if (cs.boxShadow !== "none") shadows[cs.boxShadow] = (shadows[cs.boxShadow] || 0) + 1;
      }
      const top = o => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 12);
      const headings = Array.from(document.querySelectorAll("h1,h2,h3,h4,h5,h6")).map(h => h.tagName);
      return { fonts: top(fonts), textColors: top(text), backgrounds: top(bg), radii: top(radii), shadows: top(shadows).length, headings, title: document.title };
    });
    await page.addScriptTag({ content: axeSource });
    axe = await page.evaluate(async () => {
      const r = await window.axe.run(document, { resultTypes: ["violations"] });
      return r.violations.map(v => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.length }));
    });
  }
  await page.close();
}
await browser.close();

fs.writeFileSync(path.join(resultDir, "styles.json"), JSON.stringify({ ...styles, horizontalOverflow: overflow }, null, 2));
fs.writeFileSync(path.join(resultDir, "axe.json"), JSON.stringify({ note: "Diagnostic only. Not evidence of WCAG conformance.", violations: axe }, null, 2));
fs.writeFileSync(path.join(resultDir, "console.json"), JSON.stringify(consoleLog, null, 2));
console.log(JSON.stringify({ resultDir, axeViolations: axe.length, overflow, fonts: styles.fonts.slice(0, 3) }));
