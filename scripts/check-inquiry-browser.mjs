import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch(process.env.PLAYWRIGHT_CHANNEL ? { channel: process.env.PLAYWRIGHT_CHANNEL } : {});
try {
  const page = await browser.newPage();
  let requests = 0;
  let release;
  const pending = new Promise((resolve) => { release = resolve; });
  await page.route("**/api/contact.php", async (route) => {
    requests++;
    await pending;
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true }) });
  });
  await page.goto((process.env.QA_URL || "http://127.0.0.1:4186") + "/contact/");
  await page.getByLabel("Full name").fill("Test Client");
  await page.getByLabel("Email address").fill("client@example.com");
  await page.getByLabel("Service of interest").selectOption({ label: "Help me decide" });
  await page.getByLabel("Tell us about your project").fill("A test project");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Send inquiry" }).click();
  await page.getByRole("button", { name: "Sending…" }).waitFor();
  assert.equal(await page.getByRole("button", { name: "Sending…" }).isDisabled(), true);
  await page.locator("form.inquiry").evaluate((form) => form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })));
  assert.equal(requests, 1);
  release();
  await page.getByText("Thank you. Your project inquiry has been sent.").waitFor();
  assert.equal(await page.getByLabel("Full name").inputValue(), "");
  await page.unroute("**/api/contact.php");
  await page.route("**/api/contact.php", (route) => route.fulfill({ status: 503, contentType: "application/json", body: JSON.stringify({ ok: false, message: "Please try again later." }) }));
  await page.getByLabel("Full name").fill("Test Client");
  await page.getByLabel("Email address").fill("client@example.com");
  await page.getByLabel("Service of interest").selectOption({ label: "Help me decide" });
  await page.getByLabel("Tell us about your project").fill("A test project");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Send inquiry" }).click();
  await page.getByText("Please try again later.").waitFor();
  assert.equal(await page.getByLabel("Full name").inputValue(), "Test Client");
  console.log("Duplicate submission and success reset checks passed.");
} finally {
  await browser.close();
}
