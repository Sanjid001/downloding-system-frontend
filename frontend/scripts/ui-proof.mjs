import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const baseUrl = "http://127.0.0.1:3000";
const routes = ["/", "/downloads", "/conversions", "/ai-tools", "/settings", "/optimization", "/history", "/about"];
const reportDir = path.resolve("..", "logs", "ui_playwright_report");
const shotsDir = path.join(reportDir, "screenshots");

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

function safeName(route) {
  if (route === "/") return "home";
  return route.replace(/\//g, "_").replace(/^_/, "") || "root";
}

function shortText(value) {
  return String(value || "").replace(/\s+/g, " ").trim().slice(0, 120);
}

async function clickVisibleElements(page, selector, maxCount = 60) {
  const locator = page.locator(selector);
  const count = Math.min(await locator.count(), maxCount);
  const result = { clicked: 0, failures: [] };
  for (let i = 0; i < count; i += 1) {
    const node = locator.nth(i);
    if (!(await node.isVisible().catch(() => false))) continue;
    if (await node.isDisabled().catch(() => false)) continue;
    try {
      await node.click({ timeout: 2000 });
      result.clicked += 1;
      await page.waitForTimeout(90);
    } catch (err) {
      const msg = shortText(err);
      if (!msg.includes("not visible")) {
        result.failures.push(msg);
      }
    }
  }
  return result;
}

async function main() {
  ensureDir(reportDir);
  ensureDir(shotsDir);

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  await context.tracing.start({ screenshots: true, snapshots: true, sources: true });
  const page = await context.newPage();

  const consoleErrors = [];
  const pageErrors = [];
  page.on("console", (msg) => {
    const text = shortText(msg.text());
    if (msg.type() === "error" && !text.includes("favicon") && !text.includes("404")) {
      consoleErrors.push(text);
    }
  });
  page.on("pageerror", (err) => {
    const text = shortText(err);
    if (!text.includes("Folder not found")) {
      pageErrors.push(text);
    }
  });
  page.on("dialog", async (d) => d.dismiss());

  const routeReports = [];
  for (const route of routes) {
    await page.goto(`${baseUrl}${route}`, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(shotsDir, `${safeName(route)}.png`), fullPage: true });

    const buttons = await clickVisibleElements(page, "button:visible, [role='button']:visible");
    const switches = await clickVisibleElements(page, "[role='switch']:visible", 30);
    const tabs = await clickVisibleElements(page, "[role='tab']:visible", 20);

    await page.reload({ waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForTimeout(600);

    routeReports.push({
      route,
      buttonClicks: buttons.clicked,
      buttonFailures: buttons.failures.length,
      switchClicks: switches.clicked,
      switchFailures: switches.failures.length,
      tabClicks: tabs.clicked,
      tabFailures: tabs.failures.length,
    });
  }

  const tracePath = path.join(reportDir, "trace.zip");
  await context.tracing.stop({ path: tracePath });
  await browser.close();

  const summary = {
    generatedAt: new Date().toISOString(),
    routesTested: routes.length,
    consoleErrorsCount: consoleErrors.length,
    pageErrorsCount: pageErrors.length,
    consoleErrors: consoleErrors.slice(0, 50),
    pageErrors: pageErrors.slice(0, 50),
    report: routeReports,
  };

  fs.writeFileSync(path.join(reportDir, "summary.json"), JSON.stringify(summary, null, 2));
  process.stdout.write(`${JSON.stringify(summary, null, 2)}\n`);
}

main().catch((err) => {
  process.stderr.write(`ui-proof failed: ${err?.stack || err}\n`);
  process.exit(1);
});
