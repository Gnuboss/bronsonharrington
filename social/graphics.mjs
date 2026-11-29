// Single-image graphics: social/graphics/<name>.html -> social/out/<name>.png (1080x1080)
import { createRequire } from 'node:module';
import { readdirSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(here, 'out'); mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
for (const f of readdirSync(resolve(here, 'graphics')).filter((f) => f.endsWith('.html'))) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1500 }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(resolve(here, 'graphics', f)).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const over = await page.evaluate(() => { const g = document.querySelector('.g'); return g.scrollHeight > g.clientHeight + 2; });
  await (await page.$('.g')).screenshot({ path: resolve(out, f.replace('.html', '.png')) });
  console.log(f.replace('.html', '.png') + (over ? ' · OVERFLOW' : ''));
  await page.close();
}
await browser.close();
