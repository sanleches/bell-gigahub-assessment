/* Renders the component-level PoC screenshots for the disclosure report.
 * Runs inside the pinned rootless Playwright container with --network=none.
 * Both variants load the same HTML from an intercepted same-origin http URL,
 * matching the offline harness's transport; only the jQuery bytes differ.
 */
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const ROOT = "/work";
const OUT = process.env.POC_OUTPUT || "/output";
fs.mkdirSync(OUT, { recursive: true });

const PAGE_HTML = fs.readFileSync(path.join(ROOT, "poc", "poc.html"), "utf8");
const CORS = { "Access-Control-Allow-Origin": "*" };
const VARIANTS = [
  { id: "router", file: "evidence/jquery-router.js" },
  { id: "control", file: "evidence/jquery-control.js" },
];

async function main() {
  const browser = await chromium.launch({ headless: true, chromiumSandbox: false });
  const results = [];
  try {
    for (const variant of VARIANTS) {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      await ctx.route("**/*", async route => {
        const url = route.request().url();
        const u = new URL(url);
        if (u.pathname === "/poc-page") {
          return route.fulfill({ status: 200, contentType: "text/html", body: PAGE_HTML });
        }
        if (u.pathname === "/jquery.js") {
          return route.fulfill({ status: 200, contentType: "application/javascript",
            body: fs.readFileSync(path.join(ROOT, variant.file)) });
        }
        if (u.pathname === "/poc-fragment") {
          return route.fulfill({ status: 200, contentType: "text/html",
            body: '<div id="content"><script>window.__poc4="executed";</script ></div>' });
        }
        if (u.hostname === "fixture.invalid" && u.pathname === "/fixture-script") {
          return route.fulfill({ status: 200, contentType: "text/javascript",
            headers: CORS, body: "window.__poc2='executed';" });
        }
        return route.abort();
      });
      const page = await ctx.newPage();
      const errors = [];
      page.on("pageerror", e => errors.push(String(e)));
      page.on("console", m => errors.push("console:" + m.type() + ": " + m.text()));
      await page.goto("http://poc-fixture.invalid/poc-page?variant=" + variant.id, { waitUntil: "load", timeout: 20000 });
      await page.waitForFunction(() => window.__pocDone === true, { timeout: 15000 });
      const data = await page.evaluate(() => ({
        jquery: window.jQuery && jQuery.fn.jquery,
        poc1: window.__poc1 || null, poc2: window.__poc2 || null,
        poc3: window.__poc3 || null,
        inherited: ({}).bellPoC || null,
      }));
      results.push({ variant: variant.id, ...data, page_errors: errors });
      await page.screenshot({ path: path.join(OUT, `poc-${variant.id}.png`), fullPage: true });
      await ctx.close();
    }
    fs.writeFileSync(path.join(OUT, "poc-results.json"), JSON.stringify(results, null, 2) + "\n");
    console.log(JSON.stringify(results, null, 2));
  } finally { await browser.close(); }
}
main().catch(e => { console.error(e); process.exit(1); });
