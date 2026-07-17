import { chromium } from 'playwright';
import { mkdirSync } from 'fs';
import path from 'path';

const BASE = 'http://localhost:3010/en';
const OUT = '.visual-review/screenshots';

const pages = [
  { name: 'home', path: '' },
  { name: 'about', path: '/about' },
  { name: 'company', path: '/company' },
  { name: 'mission', path: '/mission' },
  { name: 'vision', path: '/vision' },
  { name: 'values', path: '/values' },
  { name: 'history', path: '/history' },
  { name: 'chairman-message', path: '/chairman-message' },
  { name: 'leadership', path: '/leadership' },
  { name: 'services', path: '/services' },
  { name: 'industries', path: '/industries' },
  { name: 'projects', path: '/projects' },
  { name: 'partners', path: '/partners' },
  { name: 'offices', path: '/offices' },
  { name: 'careers', path: '/careers' },
  { name: 'news', path: '/news' },
  { name: 'media', path: '/media' },
  { name: 'insights', path: '/insights' },
  { name: 'publications', path: '/publications' },
  { name: 'press', path: '/press' },
  { name: 'events', path: '/events' },
  { name: 'contact', path: '/contact' },
  { name: 'investors', path: '/investors' },
  { name: 'certifications', path: '/certifications' },
  { name: 'faq', path: '/faq' },
  { name: 'request-consultation', path: '/request-consultation' },
  { name: 'request-proposal', path: '/request-proposal' },
  { name: 'privacy', path: '/privacy' },
  { name: 'terms', path: '/terms' },
];

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
});

for (const page of pages) {
  const url = `${BASE}${page.path}`;
  const p = await context.newPage();
  try {
    await p.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
    await p.waitForTimeout(1500);
    await p.screenshot({
      path: path.join(OUT, `${page.name}-full.png`),
      fullPage: true,
    });
    await p.screenshot({
      path: path.join(OUT, `${page.name}-hero.png`),
      clip: { x: 0, y: 0, width: 1440, height: 900 },
    });
    console.log(`✓ ${page.name}`);
  } catch (e) {
    console.error(`✗ ${page.name}: ${e.message}`);
  }
  await p.close();
}

await browser.close();
console.log('Done');
