import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const pages = ['/', '/projects/', '/projects/stillness-below/', '/projects/badbot/', '/about/', '/studio/', '/careers/', '/contact/'];
const results = [];
await mkdir('docs/verification', { recursive: true });
try {
 for (const width of [320, 390, 768, 1440]) {
  const context = await browser.newContext({ viewport: { width, height: 900 } });
  const page = await context.newPage();
  for (const route of pages) {
   const response = await page.goto(`http://127.0.0.1:3001${route}`);
   await page.evaluate(() => document.fonts.ready);
   const layout = await page.evaluate(() => ({ overflow: document.documentElement.scrollWidth > innerWidth, broken: [...document.images].filter(i => !i.complete || !i.naturalWidth).map(i=>i.src) }));
   const violations = (await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze()).violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => n.target) }));
   results.push({ width, route, status: response.status(), ...layout, violations });
   if ([390,1440].includes(width) && ['/', '/projects/stillness-below/'].includes(route)) await page.screenshot({ path: `docs/verification/${route === '/' ? 'home' : 'game'}-${width}.png`, fullPage: true });
  }
  if (width < 1024) {
   const button = page.locator('button[aria-controls=primary-links]');
   await button.click();
   if (await button.getAttribute('aria-expanded') !== 'true') throw Error('Menu did not open');
   await page.keyboard.press('Escape');
   if (await button.getAttribute('aria-expanded') !== 'false') throw Error('Menu did not close');
   await button.click(); await page.getByRole('navigation', {name:'Primary'}).getByRole('link', {name:'Projects',exact:true}).click();
   if (await button.getAttribute('aria-expanded') !== 'false') throw Error('Menu remained open after navigation');
  }
  await context.close();
 }
 const page = await browser.newPage();
 const missing = await page.goto('http://127.0.0.1:3001/projects/genesis/');
 if (missing.status() !== 404) throw Error(`Removed page status ${missing.status()}`);
 await writeFile('docs/verification/browser-results.json', JSON.stringify(results,null,2)+'\n');
 const errors = results.filter(r=>r.status!==200 || r.overflow || r.broken.length || r.violations.length);
 console.log(JSON.stringify({ checks: results.length, errors }, null, 2));
 if (errors.length) process.exitCode = 1;
} finally { await browser.close(); }
