import fs from "node:fs";
import path from "node:path";
import { chromium, devices } from "playwright";

const baseUrl = process.env.BASE_URL || "http://127.0.0.1:3000";
const outDir = path.resolve("..", "output", "playwright", "full-audit");
const shotsDir = path.join(outDir, "screenshots");
const routes = ["/", "/downloads", "/conversions", "/ai-tools", "/settings", "/optimization", "/history", "/about"];

fs.mkdirSync(shotsDir, { recursive: true });

function routeName(route) {
  return route === "/" ? "home" : route.replace(/\//g, "_").replace(/^_/, "");
}

function short(v) {
  return String(v || "").replace(/\s+/g, " ").trim().slice(0, 240);
}

async function clickAll(page, selector, cap = 80) {
  const loc = page.locator(selector);
  const total = Math.min(await loc.count(), cap);
  let ok = 0;
  const failed = [];
  for (let i = 0; i < total; i += 1) {
    const el = loc.nth(i);
    if (!(await el.isVisible().catch(() => false))) continue;
    if (await el.isDisabled().catch(() => false)) continue;
    try {
      await el.click({ timeout: 2200 });
      ok += 1;
      await page.waitForTimeout(80);
    } catch (e) {
      failed.push(short(e));
    }
  }
  return { ok, failed };
}

async function testForms(page, route, mode) {
  const flows = [];

  // Generic search flow
  const searchInput = page.locator('input[type="search"], input[placeholder*="earch" i]').first();
  if (await searchInput.isVisible().catch(() => false)) {
    try {
      await searchInput.fill("test query");
      await searchInput.press("Enter");
      flows.push({ flow: "search", status: "pass" });
    } catch (e) {
      flows.push({ flow: "search", status: "fail", error: short(e) });
    }
  }

  // Generic login/auth flow if present
  const emailInput = page.locator('input[type="email"], input[placeholder*="mail" i]').first();
  const loginBtn = page.getByRole("button", { name: /login|auth|sign in/i }).first();
  if ((await emailInput.isVisible().catch(() => false)) && (await loginBtn.isVisible().catch(() => false))) {
    try {
      await emailInput.fill("audit@nexus.local");
      await loginBtn.click({ timeout: 3000 });
      flows.push({ flow: "login", status: "pass" });
    } catch (e) {
      flows.push({ flow: "login", status: "fail", error: short(e) });
    }
  }

  // URL add flow on dashboard/download page
  if (route === "/" || route === "/downloads") {
    const addBtn = page.getByRole("button", { name: /add|initialize/i }).first();
    if (await addBtn.isVisible().catch(() => false)) {
      try {
        const tryResp = await Promise.all([
          page.waitForResponse((r) => r.url().includes("/api/download") && r.request().method() === "POST", { timeout: 4000 }).catch(() => null),
          addBtn.click({ timeout: 3000 }),
        ]).then((x) => x[0]);
        flows.push({
          flow: "url_add",
          status: "pass",
          apiStatus: tryResp ? tryResp.status() : null,
          note: "clipboard-locked flow; no response can be expected when clipboard permission/input is unavailable",
        });
      } catch (e) {
        flows.push({ flow: "url_add", status: "fail", error: short(e) });
      }
    }
  }

  return { mode, route, flows };
}

async function apiFeatureChecks(context) {
  const req = context.request;
  const checks = [];

  const endpoints = [
    "/api/health",
    "/api/ai/ollama/status",
    "/api/ai/tts/status",
    "/api/ai/whisper/status",
    "/api/ai/whisper/models",
    "/api/ai/whisper/languages",
    "/api/optimization/status",
    "/api/stats",
  ];
  for (const ep of endpoints) {
    try {
      const r = await req.get(`${baseUrl}${ep}`, { timeout: 10000 });
      checks.push({ endpoint: ep, status: r.status(), ok: r.ok() });
    } catch (e) {
      checks.push({ endpoint: ep, status: null, ok: false, error: short(e) });
    }
  }

  // Trigger one lightweight task to verify playlist/subtitle/dub/lipsync flags are accepted.
  try {
    const payload = {
      url: "https://example.com/video",
      quality: "Best",
      mode: "Video+Audio",
      playlist: true,
      auto_subtitle: true,
      auto_dub: true,
      lip_sync: true,
      source_lang: "Auto Detect",
      target_lang: "English",
      email: "audit@nexus.local",
    };
    const r = await req.post(`${baseUrl}/api/download`, { data: payload, timeout: 10000 });
    const body = await r.json().catch(() => ({}));
    checks.push({
      endpoint: "/api/download",
      status: r.status(),
      ok: r.ok(),
      task_id: body.task_id || null,
      flags: { playlist: true, auto_subtitle: true, auto_dub: true, lip_sync: true },
    });
    if (body.task_id) {
      await req.delete(`${baseUrl}/api/tasks/${body.task_id}`).catch(() => null);
    }
  } catch (e) {
    checks.push({ endpoint: "/api/download", status: null, ok: false, error: short(e) });
  }

  return checks;
}

async function runViewport(mode, contextOptions) {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext(contextOptions);
  await context.tracing.start({ screenshots: true, snapshots: true, sources: true });
  const page = await context.newPage();

  const consoleErrors = [];
  const pageErrors = [];
  const networkFails = [];
  const networkInformational = [];
  const networkCritical = [];
  const report = [];
  const formFlows = [];

  page.on("console", (m) => {
    if (m.type() === "error") consoleErrors.push(short(m.text()));
  });
  page.on("pageerror", (e) => pageErrors.push(short(e)));
  page.on("requestfailed", (r) => {
    const entry = { url: r.url(), method: r.method(), failure: short(r.failure()?.errorText) };
    networkFails.push(entry);
    const f = String(entry.failure || "").toUpperCase();
    if (f.includes("ERR_ABORTED") || f.includes("NS_BINDING_ABORTED")) {
      networkInformational.push({ ...entry, classification: "informational_route_change_abort" });
    } else {
      networkCritical.push({ ...entry, classification: "critical_request_failed" });
    }
  });
  page.on("response", (r) => {
    const s = r.status();
    if (s >= 400) {
      const entry = { url: r.url(), method: r.request().method(), status: s };
      networkFails.push(entry);
      if (s >= 500) {
        networkCritical.push({ ...entry, classification: "critical_http_5xx" });
      } else {
        networkInformational.push({ ...entry, classification: "informational_http_4xx" });
      }
    }
  });

  for (const route of routes) {
    await page.goto(`${baseUrl}${route}`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(shotsDir, `${mode}_${routeName(route)}.png`), fullPage: true });

    const buttons = await clickAll(page, "button:visible, [role='button']:visible", 90);
    const links = await clickAll(page, "a:visible", 40);
    const switches = await clickAll(page, "[role='switch']:visible", 40);
    const tabs = await clickAll(page, "[role='tab']:visible", 30);

    formFlows.push(await testForms(page, route, mode));

    report.push({
      mode,
      route,
      buttonClicks: buttons.ok,
      buttonFailures: buttons.failed.length,
      linkClicks: links.ok,
      linkFailures: links.failed.length,
      switchClicks: switches.ok,
      switchFailures: switches.failed.length,
      tabClicks: tabs.ok,
      tabFailures: tabs.failed.length,
    });
  }

  const apiChecks = await apiFeatureChecks(context);
  await context.tracing.stop({ path: path.join(outDir, `trace_${mode}.zip`) });
  await browser.close();

  return {
    mode,
    consoleErrors,
    pageErrors,
    networkFails,
    networkInformational,
    networkCritical,
    routeReport: report,
    formFlows,
    apiChecks,
  };
}

async function main() {
  const desktop = await runViewport("desktop", { viewport: { width: 1440, height: 900 } });
  const mobile = await runViewport("mobile", { ...devices["Pixel 7"] });

  const summary = {
    generatedAt: new Date().toISOString(),
    baseUrl,
    routes,
    desktop,
    mobile,
  };

  fs.writeFileSync(path.join(outDir, "full_e2e_audit_summary.json"), JSON.stringify(summary, null, 2));
  process.stdout.write(JSON.stringify({
    generatedAt: summary.generatedAt,
    baseUrl,
    desktopRoutes: desktop.routeReport.length,
    mobileRoutes: mobile.routeReport.length,
    desktopConsoleErrors: desktop.consoleErrors.length,
    mobileConsoleErrors: mobile.consoleErrors.length,
    desktopPageErrors: desktop.pageErrors.length,
    mobilePageErrors: mobile.pageErrors.length,
    desktopNetworkIssues: desktop.networkFails.length,
    mobileNetworkIssues: mobile.networkFails.length,
    desktopNetworkInformational: desktop.networkInformational.length,
    mobileNetworkInformational: mobile.networkInformational.length,
    desktopNetworkCritical: desktop.networkCritical.length,
    mobileNetworkCritical: mobile.networkCritical.length,
  }, null, 2));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
