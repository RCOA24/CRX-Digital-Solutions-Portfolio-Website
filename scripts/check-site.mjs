import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import assert from "node:assert/strict";
import AxeBuilder from "@axe-core/playwright";
const base = process.env.QA_URL || "http://127.0.0.1:4186";
const stage = process.argv[2] || "release";
const routes =
  stage === "release"
    ? [
        "/",
        "/work/",
        "/work/blueprint/",
        "/work/dembassy/",
        "/services/",
        "/about/",
        "/contact/",
      ]
    : ["/"];
const widths =
  stage === "release" ? [320, 375, 768, 1024, 1440, 1920] : [375, 768, 1440];
const browser = await chromium.launch(
  process.env.PLAYWRIGHT_CHANNEL
    ? { channel: process.env.PLAYWRIGHT_CHANNEL }
    : {},
);
try {
  await mkdir(".qa", { recursive: true });
  for (const width of widths) {
    const ctx = await browser.newContext({
      viewport: { width, height: 900 },
      reducedMotion: "reduce",
    });
    const page = await ctx.newPage();
    for (const route of routes) {
      const response = await page.goto(base + route);
      assert.equal(response?.status(), 200, route);
      await page.evaluate(() => document.fonts.ready);
      await page.locator("h1").waitFor();
      assert.equal(await page.locator("h1").count(), 1);
      if (stage !== "shell") {
        const broken = await page.locator("img").evaluateAll(async (images) => {
          for (const img of images) img.loading = "eager";
          await Promise.allSettled(images.map((img) => img.decode()));
          return images
            .filter((img) => !img.naturalWidth)
            .map((img) => img.src);
        });
        assert.deepEqual(broken, [], route);
      }
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        route + " overflows at " + width,
      );
      if (stage !== "release" || [375, 768, 1440].includes(width)) {
        await page.screenshot({
          path:
            ".qa/" +
            stage +
            "-" +
            width +
            "-" +
            route.replaceAll("/", "_") +
            ".png",
          fullPage: true,
        });
      }
      if (stage === "release" && width === 375) {
        const { violations } = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze();
        assert.deepEqual(
          violations.map((v) => ({
            id: v.id,
            target: v.nodes.map((n) => n.target),
          })),
          [],
          route,
        );
      }
    }
    if (width === 375) {
      await page.getByRole("button", { name: "Menu" }).click();
      await page
        .getByRole("navigation", { name: "Main navigation" })
        .getByRole("link", { name: "Work", exact: true })
        .waitFor();
      await page.keyboard.press("Escape");
      assert.equal(
        await page
          .getByRole("button", { name: "Menu" })
          .getAttribute("aria-expanded"),
        "false",
      );
      if (stage === "release") {
        await page.getByRole("button", { name: "Menu" }).click();
        await page
          .locator("#main-nav")
          .getByRole("link", { name: "Work", exact: true })
          .click();
        await page
          .getByRole("link", { name: /Blueprint website preview/ })
          .click();
        await page
          .getByRole("heading", { name: "Blueprint", exact: true })
          .waitFor();
        await page.getByRole("link", { name: "Dembassy", exact: true }).click();
        await page.reload();
        await page
          .getByRole("heading", { name: "Dembassy", exact: true })
          .waitFor();
        await page.goto(base + "/contact/");
        const send = page.getByRole("button", { name: "Send inquiry" });
        await send.click();
        assert.equal((await page.locator(":invalid").count()) > 0, true);
        await page.getByLabel("Full name").fill("QA visitor");
        await page.getByLabel("Email address").fill("qa@example.invalid");
        await page
          .getByLabel("Service of interest")
          .selectOption("Help me decide");
        await page
          .getByLabel("Tell us about your project")
          .fill("A browser test.");
        await page.getByRole("checkbox").check();
        for (const ok of [false, true]) {
          await page.route(
            "**/api/contact.php",
            (request) =>
              request.fulfill({
                status: ok ? 200 : 503,
                json: { ok, message: ok ? "Sent" : "Try again later." },
              }),
            { times: 1 },
          );
          await send.click();
          await page
            .getByText(
              ok
                ? "Thank you. Your project inquiry has been sent."
                : "Try again later.",
              { exact: true },
            )
            .waitFor();
          assert.equal(
            await page.getByLabel("Full name").inputValue(),
            ok ? "" : "QA visitor",
          );
        }
      }
    }
    console.log(stage, width, "passed");
    await ctx.close();
  }
} finally {
  await browser.close();
}
