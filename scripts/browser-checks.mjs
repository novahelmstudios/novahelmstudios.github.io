import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { mkdir, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
const base = process.env.PREVIEW_URL || "http://127.0.0.1:3001";
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "msedge",
  headless: true,
});
const context = await browser.newContext();
const page = await context.newPage();
const sizes = [
  [320, 568],
  [375, 812],
  [390, 844],
  [768, 1024],
  [1024, 768],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
  [2560, 1440],
  [3440, 1440],
  [844, 390],
];
const routes = [
  "/",
  "/games/",
  "/games/stillness-below/",
  "/studio/",
  "/media/",
  "/press/",
  "/contact/",
  "/privacy/",
  "/news/",
  "/careers/",
];
const result = { layouts: [], accessibility: [], interactions: [], errors: [] };
await mkdir("docs/screenshots", { recursive: true });
page.on("pageerror", (e) => result.errors.push(e.message));
for (const [width, height] of sizes) {
  await page.setViewportSize({ width, height });
  for (const route of routes) {
    const response = await page.goto(base + route, {
      waitUntil: "networkidle",
    });
    await page.evaluate(() => document.fonts.ready);
    const metrics = await page.evaluate(() => ({
      viewport: innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      h1: document.querySelectorAll("h1").length,
      brokenImages: [...document.images]
        .filter((i) => !i.complete || !i.naturalWidth)
        .map((i) => i.src),
    }));
    result.layouts.push({
      route,
      width,
      height,
      status: response.status(),
      ...metrics,
    });
    if ([390, 768, 1440].includes(width))
      await page.screenshot({
        path: `docs/screenshots/after-${route === "/" ? "home" : route.split("/").filter(Boolean).join("-")}-${width}.jpg`,
        fullPage: true,
        type: "jpeg",
        quality: 80,
      });
    if ([390, 1440].includes(width)) {
      const axe = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      result.accessibility.push({
        route,
        width,
        violations: axe.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          description: v.description,
          nodes: v.nodes.map((n) => ({
            target: n.target,
            summary: n.failureSummary,
          })),
        })),
      });
    }
  }
  await writeFile(
    "docs/engineering/browser-results.json",
    JSON.stringify(result, null, 2),
  );
  console.log(`Checked ${width} × ${height}`);
}
await page.setViewportSize({ width: 390, height: 844 });
await page.goto(base + "/");
await page.getByRole("button", { name: "MENU +" }).click();
assert.equal(
  await page.locator("#menu-toggle").getAttribute("aria-expanded"),
  "true",
);
await page.keyboard.press("Escape");
assert.equal(
  await page.locator("#menu-toggle").getAttribute("aria-expanded"),
  "false",
);
assert.equal(
  await page
    .locator("#menu-toggle")
    .evaluate((e) => e === document.activeElement),
  true,
);
result.interactions.push("Mobile menu opens; Escape closes and restores focus");
await page.getByRole("button", { name: "MENU +" }).click();
await page.getByRole("link", { name: "02 Games" }).click();
await page.waitForURL(base + "/games/");
await page.getByRole("button", { name: "MENU +" }).waitFor();
result.interactions.push("Mobile link changes URL and closes menu");
await page.goBack();
await page.waitForURL(base + "/");
assert.equal(new URL(page.url()).pathname, "/");
await page.goForward();
await page.waitForURL(base + "/games/");
assert.equal(new URL(page.url()).pathname, "/games/");
result.interactions.push("Browser back/forward");
await page.setViewportSize({ width: 1440, height: 900 });
await page.goto(base + "/contact/");
assert.equal(
  await page
    .getByRole("link", { name: "05 Contact" })
    .getAttribute("aria-current"),
  "page",
);
result.interactions.push("Active navigation identifies contact route");
await page.goto(base + "/");
await page.keyboard.press("Tab");
assert.equal(
  await page.evaluate(() => document.activeElement.textContent),
  "Skip to content",
);
await page.keyboard.press("Enter");
assert.equal(
  await page.evaluate(() => document.activeElement.id),
  "main-content",
);
result.interactions.push("Keyboard skip link focuses main content");
for (const route of ["/about/", "/projects/", "/projects/stillness-below/"]) {
  assert.equal((await page.goto(base + route)).status(), 200);
}
result.interactions.push("Useful legacy routes");
const missing = await page.goto(base + "/projects/genesis/");
assert.equal(missing.status(), 404);
assert.equal(
  await page.getByRole("heading", { name: "Off the map." }).count(),
  1,
);
result.interactions.push("Removed project returns custom 404");
await page.emulateMedia({ reducedMotion: "reduce" });
await page.goto(base + "/");
assert.equal(
  await page.evaluate(
    () => getComputedStyle(document.documentElement).scrollBehavior,
  ),
  "auto",
);
result.interactions.push("Reduced-motion disables smooth scrolling");
await page.setViewportSize({ width: 390, height: 844 });
await page.getByRole("button", { name: "MENU +" }).click();
const axeOpen = await new AxeBuilder({ page })
  .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
  .analyze();
result.accessibility.push({
  route: "mobile-menu-open",
  width: 390,
  violations: axeOpen.violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    nodes: v.nodes.map((n) => n.target),
  })),
});
const noJs = await browser.newContext({
  javaScriptEnabled: false,
  viewport: { width: 1440, height: 900 },
});
const plain = await noJs.newPage();
await plain.goto(base + "/games/stillness-below/");
assert.equal(
  await plain
    .getByRole("heading", { name: "Stillness Below", exact: true })
    .count(),
  1,
);
result.interactions.push("Core game content renders without JavaScript");
await noJs.close();
await writeFile(
  "docs/engineering/browser-results.json",
  JSON.stringify(result, null, 2),
);
await browser.close();
const layoutErrors = result.layouts.filter(
  (r) =>
    r.status !== 200 ||
    r.scrollWidth > r.viewport ||
    r.h1 !== 1 ||
    r.brokenImages.length,
);
const violations = result.accessibility.filter((r) => r.violations.length);
console.log(
  JSON.stringify(
    {
      layouts: result.layouts.length,
      layoutErrors,
      accessibilityPages: result.accessibility.length,
      violations,
      interactions: result.interactions,
      errors: result.errors,
    },
    null,
    2,
  ),
);
process.exitCode =
  layoutErrors.length || violations.length || result.errors.length ? 1 : 0;
