import { chromium } from "playwright";

const base = process.env.BASE_URL || "http://127.0.0.1:3000";
const routes = ["/", "/downloads", "/conversions", "/ai-tools", "/settings", "/optimization", "/history", "/about"]; // heavy + others

const run = async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const result = { base, steps: [] };

  await page.goto(`${base}/`, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(800);

  for (const route of routes) {
    const start = Date.now();
    const link = page.locator(`a[href='${route}']`).first();
    const hasLink = await link.isVisible().catch(() => false);
    if (hasLink) {
      await link.click({ timeout: 8000 });
      await page.waitForURL(`**${route}`, { timeout: 30000 });
    } else {
      await page.goto(`${base}${route}`, { waitUntil: "domcontentloaded", timeout: 60000 });
    }
    await page.waitForTimeout(400);
    const elapsedMs = Date.now() - start;
    result.steps.push({ route, elapsed_ms: elapsedMs });
  }

  await browser.close();
  process.stdout.write(JSON.stringify(result, null, 2));
};

run().catch((err) => {
  process.stderr.write(String(err));
  process.exit(1);
});
