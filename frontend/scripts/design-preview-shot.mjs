import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const base = process.env.BASE_URL || "http://127.0.0.1:3000";
const outDir = path.resolve("..", "logs");
fs.mkdirSync(outDir, { recursive: true });
const shotPath = path.join(outDir, "design_preview.png");

const run = async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const consoleErrors = [];
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(m.text()); });

  await page.goto(`${base}/design-preview`, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: shotPath, fullPage: true });

  await browser.close();
  process.stdout.write(JSON.stringify({ screenshot: shotPath, consoleErrors }, null, 2));
};

run().catch((err) => {
  process.stderr.write(String(err));
  process.exit(1);
});
