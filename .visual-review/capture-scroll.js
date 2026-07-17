const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const OUT = '.visual-review/screenshots-v2';
fs.mkdirSync(OUT, { recursive: true });

const pages = [
  ['home', '/en'],
  ['about', '/en/about'],
  ['services', '/en/services'],
  ['projects', '/en/projects'],
  ['industries', '/en/industries'],
  ['news', '/en/news'],
  ['contact', '/en/contact'],
];

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });

  for (const [name, route] of pages) {
    const page = await context.newPage();
    await page.goto(`http://localhost:3010${route}`, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(1500);
    await page.evaluate(async () => {
      const delay = (ms) => new Promise((r) => setTimeout(r, ms));
      const height = document.body.scrollHeight;
      for (let y = 0; y <= height; y += 300) {
        window.scrollTo(0, y);
        await delay(150);
      }
      window.scrollTo(0, 0);
      await delay(500);
    });
    await page.waitForTimeout(2500);
    await page.screenshot({ path: path.join(OUT, `${name}-full.png`), fullPage: true });
    console.log(`✓ ${name}`);
    await page.close();
  }

  await browser.close();
})();
