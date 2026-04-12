import { chromium } from "playwright";

const baseUrl = "http://127.0.0.1:3000";
const routes = [
  "/",
  "/downloads",
  "/conversions",
  "/ai-tools",
  "/settings",
  "/optimization",
  "/history",
  "/about",
];

function shortText(value) {
  return String(value || "").replace(/\s+/g, " ").trim().slice(0, 80);
}

async function clickVisibleElements(page, selector, maxCount = 80) {
  const locator = page.locator(selector);
  const count = Math.min(await locator.count(), maxCount);
  const clicked = [];
  const failures = [];

  for (let i = 0; i < count; i += 1) {
    const item = locator.nth(i);
    if (!(await item.isVisible().catch(() => false))) {
      continue;
    }
    const label =
      shortText(await item.innerText().catch(() => "")) ||
      shortText(await item.getAttribute("aria-label").catch(() => "")) ||
      `${selector}#${i}`;

    try {
      await item.click({ timeout: 2000 });
      clicked.push(label);
      await page.waitForTimeout(120);
    } catch (err) {
      failures.push({ label, error: shortText(err) });
    }
  }

  return { clicked, failures };
}

async function fillInputsWithInvalidData(page) {
  const locator = page.locator("input[type='text']:visible, input:not([type]):visible");
  const count = Math.min(await locator.count(), 6);
  const changed = [];
  for (let i = 0; i < count; i += 1) {
    const item = locator.nth(i);
    try {
      await item.fill("!invalid://input");
      changed.push(i);
    } catch {
      // ignore read-only or masked inputs
    }
  }
  return changed.length;
}

async function run() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  const consoleErrors = [];
  const pageErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") {
      consoleErrors.push(shortText(msg.text()));
    }
  });
  page.on("pageerror", (err) => {
    pageErrors.push(shortText(err));
  });
  page.on("dialog", async (dialog) => {
    await dialog.dismiss();
  });

  const report = [];

  for (const route of routes) {
    await page.goto(`${baseUrl}${route}`, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForTimeout(1500);

    const invalidInputsTouched = await fillInputsWithInvalidData(page);
    const buttonResult = await clickVisibleElements(page, "button:visible, [role='button']:visible");
    const switchResult = await clickVisibleElements(page, "[role='switch']:visible", 40);
    const tabResult = await clickVisibleElements(page, "[role='tab']:visible", 30);

    await page.reload({ waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForTimeout(1000);

    report.push({
      route,
      invalidInputsTouched,
      buttonClicks: buttonResult.clicked.length,
      buttonFailures: buttonResult.failures.length,
      switchClicks: switchResult.clicked.length,
      switchFailures: switchResult.failures.length,
      tabClicks: tabResult.clicked.length,
      tabFailures: tabResult.failures.length,
      sampleButtonFailures: buttonResult.failures.slice(0, 5),
    });
  }

  await browser.close();

  const summary = {
    routesTested: routes.length,
    consoleErrorsCount: consoleErrors.length,
    pageErrorsCount: pageErrors.length,
    consoleErrors: consoleErrors.slice(0, 30),
    pageErrors: pageErrors.slice(0, 30),
    report,
  };

  process.stdout.write(`${JSON.stringify(summary, null, 2)}\n`);
}

run().catch((err) => {
  process.stderr.write(`UI smoke failed: ${err?.stack || err}\n`);
  process.exit(1);
});
