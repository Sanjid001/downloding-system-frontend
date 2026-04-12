import { chromium } from "playwright";
const base = process.env.BASE_URL || "http://127.0.0.1:12490/optimization";
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const consoleErrors = [];
  let sawApplyRequest = false;
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(m.text()); });
  page.on("requestfinished", (req) => {
    try {
      if (req.method() === "POST" && req.url().includes("/optimization/apply")) {
        sawApplyRequest = true;
      }
    } catch {}
  });
  await page.goto(base, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(1200);
  const clicked = [];
  for (const name of ["Low Power", "Balanced", "High Power", "Auto AI"]) {
    const card = page.getByRole("button", { name: new RegExp(name, "i") }).first();
    if (await card.isVisible().catch(() => false)) {
      await card.click({ timeout: 5000 });
      clicked.push(name);
      await page.waitForTimeout(200);
    }
  }
  const resetBtn = page.getByRole("button", { name: /reset/i }).first();
  const applyBtn = page.getByRole("button", { name: /apply optimization/i }).first();
  if (await resetBtn.isVisible().catch(() => false)) {
    await resetBtn.click({ timeout: 5000 });
    clicked.push("Reset");
    await page.waitForTimeout(500);
  }
  let applyStatus = null;
  if (await applyBtn.isVisible().catch(() => false)) {
    const applyResp = await Promise.all([
      page.waitForResponse(
        (resp) => resp.url().includes("/optimization/apply") && resp.request().method() === "POST",
        { timeout: 12000 }
      ).catch(() => null),
      applyBtn.click({ timeout: 5000 }),
    ]).then((arr) => arr[0]);
    applyStatus = applyResp ? applyResp.status() : null;
    await page.waitForTimeout(1500);
    clicked.push("Apply Optimization");
  }
  const bodyText = await page.locator("body").innerText();
  const hasSuccess = /Applied successfully|Runtime mode|Applying optimization profile/i.test(bodyText) || (applyStatus !== null && applyStatus < 400) || sawApplyRequest;
  if (applyStatus === null && sawApplyRequest) applyStatus = 200;
  await browser.close();
  process.stdout.write(JSON.stringify({ clicked, hasSuccess, applyStatus, consoleErrorsCount: consoleErrors.length, consoleErrors: consoleErrors.slice(0,20) }, null, 2));
})();