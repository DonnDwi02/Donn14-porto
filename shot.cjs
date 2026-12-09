const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await page.goto('http://localhost:5175/', { waitUntil: 'networkidle' });
  // force reveal animations to settle
  await page.evaluate(async () => {
    await new Promise((r) => setTimeout(r, 300));
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 1200));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 600));
  });
  await page.waitForTimeout(800);
  await page.screenshot({ path: '/workspaces/Donn14-porto/shot-1440.png', fullPage: true });
  console.log('shots done');
  await browser.close();
})();
