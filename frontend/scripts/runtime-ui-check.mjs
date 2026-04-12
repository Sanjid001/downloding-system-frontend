import { chromium } from "playwright";

const mode = process.argv[2] || "online";
const base = process.env.BASE_URL || "http://127.0.0.1:3000";
const url = mode === "dashboard" ? `${base}/` : `${base}/optimization`;

const run = async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const consoleErrors = [];
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(m.text()); });

  if (mode === "offline") {
    await page.route("**/api/optimization/status", (route) => route.abort());
  }

  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(mode === "offline" ? 5500 : 1500);

  const result = { mode, consoleErrors };

  if (mode === "online") {
    const offlineVisible = await page.locator("text=Optimization core is offline").first().isVisible().catch(() => false);
    result.online_ui_ok = !offlineVisible;

    const applyBtn = page.getByRole("button", { name: /apply optimization/i }).first();
    if (await applyBtn.isVisible().catch(() => false)) {
      await applyBtn.click({ timeout: 5000 });
      await page.waitForTimeout(4200);
      const appliedLocator = page.locator("text=/Applied successfully|Runtime mode/i").first();
      result.apply_ok = await appliedLocator.isVisible().catch(() => false);
    } else {
      result.apply_ok = false;
    }
  }

  if (mode === "offline") {
    const offlineVisible = await page.locator("text=Optimization core is offline").first().isVisible().catch(() => false);
    result.offline_ui_ok = offlineVisible;
  }

  if (mode === "dashboard") {
    const logRows = page.locator("div.max-h-48.overflow-y-auto > div");
    result.log_count = await logRows.count();
    try {
      result.memory = await page.evaluate(() => (performance && performance.memory) ? performance.memory : null);
      result.timing = await page.evaluate(() => {
        if (!performance || !performance.timing) return null;
        const t = performance.timing;
        return {
          responseEnd: t.responseEnd,
          domContentLoadedEventEnd: t.domContentLoadedEventEnd,
          loadEventEnd: t.loadEventEnd,
        };
      });
    } catch {
      result.memory = null;
      result.timing = null;
    }
  }

  await browser.close();
  process.stdout.write(JSON.stringify(result, null, 2));
};

run().catch((err) => {
  process.stderr.write(String(err));
  process.exit(1);
});
