import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const base = process.env.BASE_URL || "http://127.0.0.1:3000";
const outDir = path.resolve("..", "logs");
fs.mkdirSync(outDir, { recursive: true });
const shotPath = path.join(outDir, "dashboard_ui_check.png");
const shotAfter = path.join(outDir, "dashboard_ui_click.png");

const run = async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const consoleErrors = [];
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(m.text()); });

  await page.goto(`${base}/`, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: shotPath, fullPage: true });

  const addBtn = page.getByRole("button", { name: /add/i }).first();
  if (await addBtn.isVisible().catch(() => false)) {
    await addBtn.click({ timeout: 5000 });
    await page.waitForTimeout(250);
    await page.screenshot({ path: shotAfter, fullPage: true });
  }

  await browser.close();
  process.stdout.write(JSON.stringify({ screenshot: shotPath, screenshot_after_click: shotAfter, consoleErrors }, null, 2));
};

run().catch((err) => {
  process.stderr.write(String(err));
  process.exit(1);
});
