#!/bin/bash
export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:$PATH"
cd /Users/majidalhabsi/fdn-website/fdn-website
mkdir -p .visual-review/screenshots-v2

capture() {
  local name="$1"
  local path="$2"
  echo "Capturing $name with scroll..."
  node - <<NODE
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3010${path}', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(1500);
  // Scroll through entire page to trigger intersection observers
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 400;
      const timer = setInterval(() => {
        window.scrollBy(0, distance);
        totalHeight += distance;
        if (totalHeight >= document.body.scrollHeight) {
          clearInterval(timer);
          window.scrollTo(0, 0);
          resolve();
        }
      }, 100);
    });
  });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: '.visual-review/screenshots-v2/${name}-full.png', fullPage: true });
  await browser.close();
  console.log('done ${name}');
})();
NODE
}

capture home "/en"
capture about "/en/about"
capture services "/en/services"
capture projects "/en/projects"
capture leadership "/en/leadership"
capture contact "/en/contact"
capture news "/en/news"
capture careers "/en/careers"
capture industries "/en/industries"
capture company "/en/company"

echo "Done v2"
