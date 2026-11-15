/* Explicitly authorized, bounded live UI input checks on one fixed owned router.
 * Only ordinary GET/HEAD plus guest login/read/event/logout RPC methods allowed.
 * No administrator credentials; no writes, commands, firmware, scans, or DoS.
 * Payloads only assign window.__bellLiveMarker in this disposable browser.
 */
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");
const ORIGIN = "http://192.168.2.1";
const output = process.env.LIVE_OUTPUT;
if (!output || !fs.existsSync("/.dockerenv")) throw new Error("Use the rootless live runner");
fs.mkdirSync(output);
const cases = [
  { id: "baseline", suffix: "/" },
  { id: "controller-query", suffix: "/?c=" + encodeURIComponent('element[attribute=\'<img src="/bell-marker-missing.png" onerror="window.__bellLiveMarker=12345">\']') },
  { id: "fragment", suffix: "/#element[attribute='" + encodeURIComponent('<img src="/bell-marker-missing.png" onerror="window.__bellLiveMarker=12345">') + "']" }
];
async function main() {
  // Hard stop before the outer runner cap, so a stuck browser cannot leave a container.
  const watchdog = setTimeout(() => { console.error("watchdog: bounded live run exceeded 110s"); process.exit(3); }, 110000);
  watchdog.unref();
  const browser = await chromium.launch({ headless: true, chromiumSandbox: false });
  const results = { tested_utc: new Date().toISOString(), chromium: browser.version(),
    scope: "One fixed LAN router, fresh guest contexts, two URL input candidates plus baseline; not a comprehensive penetration test",
    boundary: "Rootless Docker, default network for LAN access, all browser requests restricted to fixed router origin and read-only methods; no OS-level network=none in this live phase",
    cases: [] };
  const write = () => fs.writeFileSync(path.join(output, "live-results.json"), JSON.stringify(results, null, 2) + "\n");
  try {
    for (const test of cases) {
      const ctx = await browser.newContext({ serviceWorkers: "block", acceptDownloads: false });
      const log = { id: test.id, navigation_url: ORIGIN + test.suffix, requests_allowed: 0,
        requests_blocked: 0, rpc_method_counts: {}, blocked_method_counts: {}, page_error_count: 0 };
      let guestLogins = 0, ready = false;
      await ctx.route("**/*", async route => {
        const request = route.request();
        const u = new URL(request.url());
        let allowed = false;
        if (u.origin === ORIGIN && log.requests_allowed < 200) {
          if (["GET", "HEAD"].includes(request.method())) {
            // Only page/static resources. Never allow CGI GET command endpoints.
            allowed = u.pathname === "/" ||
              /^\/(?:js|gui|layout|app|lib|views|fonts|images|css|assets|img)\//.test(u.pathname) ||
              /^\/(?:system-csp-production|common-bundle|main-bundle)\.js$/.test(u.pathname) ||
              u.pathname === "/favicon.ico" || u.pathname === "/bell-marker-missing.png";
          } else if (request.method() === "POST" && u.pathname === "/cgi/json-req") {
            try {
              const envelope = JSON.parse(new URLSearchParams(request.postData()).get("req"));
              const actions = envelope.request.actions;
              allowed = Array.isArray(actions) && actions.length > 0 && actions.length <= 90;
              for (const action of actions) {
                const method = String(action.method);
                // Notification subscribe/unsubscribe only registers or removes an
                // in-memory listener for this disposable session; it does not write
                // router configuration. Without it the UI never leaves init.
                const ok = ["getValue", "getCapabilities", "getEvents", "logOut",
                  "subscribeForNotification", "unsubscribeForNotification",
                  "getNotificationEvents"].includes(method) ||
                  (method === "logIn" && action.parameters?.user === "guest" && guestLogins++ < 2);
                log.rpc_method_counts[method] = (log.rpc_method_counts[method] || 0) + 1;
                if (!ok) {
                  allowed = false;
                  log.blocked_method_counts[method] = (log.blocked_method_counts[method] || 0) + 1;
                }
              }
            } catch (_) { allowed = false; }
          }
        }
        if (allowed) { log.requests_allowed++; return route.continue(); }
        log.requests_blocked++;
        return route.abort();
      });
      const page = await ctx.newPage();
      page.on("pageerror", () => log.page_error_count++);
      const response = await page.goto(ORIGIN + test.suffix, { waitUntil: "domcontentloaded", timeout: 15000 });
      log.http_status = response.status();
      try {
        // Poll a condition, not a fixed delay. Stop after a bounded UI startup.
        await page.waitForFunction(() => {
          const el = document.querySelector("#init-screen");
          return !!window.jQuery && !!el &&
            (getComputedStyle(el).display === "none" || getComputedStyle(el).visibility === "hidden");
        }, { timeout: 12000 });
        ready = true;
      } catch (_) {}
      log.ui_startup_completed = ready;
      const observed = await page.evaluate(() => ({
        marker_executed: window.__bellLiveMarker === 12345,
        jquery_version: window.jQuery?.fn?.jquery || null,
        init_screen_present: !!document.querySelector("#init-screen")
      }));
      Object.assign(log, observed);
      log.interpretation = observed.marker_executed
        ? "Marker executed via URL candidate; investigate source-to-sink and rule out instrumentation"
        : (ready ? "No execution observed for this candidate" : "Inconclusive: UI initialization not confirmed");
      results.cases.push(log);
      write();
      await ctx.close();
    }
    write();
    console.log(JSON.stringify(results, null, 2));
  } finally {
    await Promise.race([browser.close(), new Promise(r => setTimeout(r, 5000))]);
  }
}
main().catch(e => { console.error(e.message); process.exitCode = 1; });
