// Captures the opening sequence at desktop and phone sizes.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { mkdirSync } from 'node:fs';
const base = process.argv[2] || 'http://localhost:4321/';
const out = process.argv[3] || 'shots';
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
for (const [name, vp, dpr] of [['desktop', { width: 1440, height: 900 }, 1], ['mobile', { width: 390, height: 844 }, 2]]) {
  const page = await browser.newPage({ viewport: vp, deviceScaleFactor: dpr });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${out}/${name}-1-gate.png` });
  await page.keyboard.press('Tab');
  await page.screenshot({ path: `${out}/${name}-2-focus.png` });
  await page.keyboard.press('Enter');
  for (const [i, t] of [[3, 900], [4, 1500], [5, 2300], [6, 3400]]) {
    await page.waitForTimeout(t - (i === 3 ? 0 : [0, 0, 0, 900, 1500, 2300][i - 1]));
    await page.screenshot({ path: `${out}/${name}-${i}-open-${t}ms.png` });
  }
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}/${name}-7-hero.png` });
  await page.mouse.wheel(0, vp.height * 1.1);
  await page.waitForTimeout(2200);
  await page.screenshot({ path: `${out}/${name}-8-prologue.png` });
  console.log(name, 'url:', page.url(), 'errors:', errors.length ? errors : 'none');
  await page.close();
}
await browser.close();
