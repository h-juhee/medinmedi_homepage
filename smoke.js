import { chromium } from "playwright";
import { server } from "./server.js";
import assert from "node:assert/strict";
import { once } from "node:events";
const browser = await chromium.launch(
  process.platform === "win32" ? { channel: "msedge" } : {},
);
try {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const origin = "http://127.0.0.1:" + server.address().port;
  for (const width of [1440, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 844 } });
    page.setDefaultTimeout(7000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.stack));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await page.route("**/*", (r) => {
      const req = r.request();
      if (new URL(req.url()).origin === origin && req.method() === "GET")
        return r.continue();
      errors.push(req.url());
      return r.abort();
    });
    await page.goto(origin);
    await page.click(".menu-button");
    await page.click(".menu-close");
    const click = (s) =>
      page
        .locator(s)
        .first()
        .evaluate((el) => el.click());
    await page.click(".channel-shortcut");
    await page.fill("textarea", "진료 시간 안내 페이지");
    await page.fill("[name=phone]", "000");
    await click(".inquiry-submit");
    assert.match(await page.textContent(".inquiry-status"), /확인/);
    await page.fill("[name=phone]", "000-0000-0000");
    await click(".inquiry-submit");
    await page.getByText(/실제 문의는/).waitFor();
    await click(".inquiry-close");
    await page.click(".demo-login");
    await page.locator("#demo-panel[open]").waitFor();
    await click("#demo-panel button");
    await click(".answer-carousel a");
    await page.locator(".answer-viewer[open]").waitFor();
    await page.keyboard.press("Escape");
    await page.evaluate(() => (location.hash = "/projects"));
    await page.locator("body.projects-route-open").waitFor();
    await click(".web-projects-list [data-preview]");
    await page.locator("#demo-panel[open]").waitFor();
    await click("#demo-panel button");
    await page.evaluate(() => (location.hash = "/projects/design"));
    await page.waitForTimeout(600);
    await page.evaluate(() => (location.hash = "top"));
    await page
      .locator("body.projects-route-open")
      .waitFor({ state: "detached" });
    assert.deepEqual(errors, []);
    console.log(width, "OK");
    await page.close();
  }
} finally {
  server.close();
  await browser.close();
}
