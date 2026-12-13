// 2026-12: în modul cu culori forțate, avertismentele panoului e27 se disting prin chenar dublu gros (nu doar prin culoare).
// Rulare: node tests/forced-colors.test.mjs
import {chromium, INDEX, check, summary} from "./_lib.mjs";
const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined});
async function probe(forced) {
  const ctx = await browser.newContext({viewport: {width: 1280, height: 800}, forcedColors: forced ? "active" : "none"});
  await ctx.route(/^https?:/, r => r.abort());
  const page = await ctx.newPage(); const errs = []; page.on("pageerror", e => errs.push(String(e)));
  await page.goto("file://" + INDEX); await page.waitForTimeout(1200);
  const r = await page.evaluate(() => {
    const root = document.createElement("div"); root.className = "e27";
    root.innerHTML = '<p class="e27-msg" id="t-norm">a</p><p class="e27-msg e27-warn" id="t-warn">b</p>';
    document.body.appendChild(root);
    const n = getComputedStyle(root.querySelector("#t-norm")), w = getComputedStyle(root.querySelector("#t-warn"));
    const out = {nStyle: n.borderTopStyle, wStyle: w.borderTopStyle, wWidth: w.borderTopWidth, fc: matchMedia("(forced-colors: active)").matches};
    root.remove(); return out;
  });
  await ctx.close(); return {r, errs};
}
const f = await probe(true), n = await probe(false);
check("culori forțate emulate", f.r.fc, f.r);
check("avertismentul are chenar dublu gros în culori forțate", f.r.wStyle === "double" && f.r.wWidth === "3px", f.r);
check("aspectul normal neschimbat", n.r.wStyle !== "double", n.r);
check("fără erori de pagină", !f.errs.length && !n.errs.length, [f.errs, n.errs]);
await browser.close(); summary();
