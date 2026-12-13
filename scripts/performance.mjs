import lighthouse from "lighthouse";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { launch } = require(
  require.resolve("chrome-launcher", {
    paths: [require.resolve("lighthouse")],
  }),
);
import { mkdir, writeFile } from "node:fs/promises";
const chrome = await launch({
  chromePath:
    process.env.CHROME_PATH ||
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  chromeFlags: ["--headless"],
});
try {
  await mkdir("docs/engineering/lighthouse", { recursive: true });
  for (const route of ["/games/stillness-below/", "/"]) {
    const slug = route === "/" ? "home" : "stillness-below";
    const { lhr, report } = await lighthouse(
      (process.env.PREVIEW_URL || "http://127.0.0.1:3001") + route,
      {
        port: chrome.port,
        output: "html",
        onlyCategories: [
          "performance",
          "accessibility",
          "best-practices",
          "seo",
        ],
      },
    );
    await writeFile(
      `docs/engineering/lighthouse/${slug}.html`,
      report.replace(/[ \t]+$/gm, ""),
    );
    const summary = {
      url: lhr.finalDisplayedUrl,
      fetchTime: lhr.fetchTime,
      settings: lhr.configSettings,
      categories: Object.fromEntries(
        Object.entries(lhr.categories).map(([k, v]) => [k, v.score]),
      ),
      metrics: Object.fromEntries(
        [
          "largest-contentful-paint",
          "cumulative-layout-shift",
          "total-blocking-time",
          "first-contentful-paint",
          "speed-index",
        ].map((k) => [
          k,
          {
            value: lhr.audits[k].numericValue,
            display: lhr.audits[k].displayValue,
          },
        ]),
      ),
    };
    await writeFile(
      `docs/engineering/lighthouse/${slug}.json`,
      JSON.stringify(summary, null, 2),
    );
    console.log(JSON.stringify(summary));
  }
} finally {
  await chrome.kill();
}
