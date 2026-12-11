import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const [vw, vh, out] = [+process.argv[2], +process.argv[3], process.argv[4]];
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: vw, height: vh }, recordVideo: { dir: out, size: { width: vw, height: vh } } });
const p = await ctx.newPage();
await p.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
await p.waitForTimeout(1500);
await p.click('[data-seal]');
await p.waitForTimeout(5200);
for (let i = 0; i < 14; i++) { await p.mouse.wheel(0, 90); await p.waitForTimeout(90); }
await p.waitForTimeout(2200);
await ctx.close(); await b.close();
