// Carousel builder: social/decks/<slug>.json -> social/out/<slug>.pdf (+ PNG previews)
// Usage: node social/build.mjs [slug ...]   (no args = every deck)
// 1080x1350 (4:5) slides, same green-on-black terminal look as the site.
// LinkedIn takes the PDF as a "document" post. Put the guide link in the caption or first comment.
import { createRequire } from 'node:module';
import { readdirSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Playwright is installed globally in the build environment, not a site dependency
const { chromium } = createRequire(import.meta.url)('playwright');
const here = dirname(fileURLToPath(import.meta.url));
const fonts = pathToFileURL(resolve(here, '../public/fonts')).href;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); // **amber emphasis**

const css = `
@font-face{font-family:VT323;src:url(${fonts}/vt323.woff2)}
@font-face{font-family:JB;src:url(${fonts}/jetbrains-mono-var.woff2);font-weight:100 800}
:root{--ink:#3DFF7A;--paper:#050805;--accent:#FFB000;--soft:#35DA68;--muted:#2DBA59;--faint:#279C4B;--hair:#0D2B15;--rule:#1F9E48}
*{box-sizing:border-box;margin:0;padding:0}
@page{size:1080px 1350px;margin:0}
html,body{background:var(--paper)}
.slide{position:relative;width:1080px;height:1350px;overflow:hidden;background:var(--paper);color:var(--soft);font-family:JB,monospace;page-break-after:always;display:flex;flex-direction:column;padding:96px 88px 80px}
.slide::before{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(0,0,0,.18) 0 1px,transparent 1px 4px);z-index:5}
.slide::after{content:"";position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 220px 50px rgba(61,255,122,.07)}
.top{display:flex;justify-content:space-between;font-size:30px;color:var(--faint);letter-spacing:.02em}
.top .path{color:var(--accent)}
.body{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:flex-start;gap:40px;padding:56px 0 30px}
h1,h2{font-family:VT323,monospace;font-weight:400;color:var(--ink);text-shadow:0 0 28px rgba(61,255,122,.35);line-height:.95;letter-spacing:-.01em}
h1{font-size:148px}
h2{font-size:128px}
.sub{font-size:40px;line-height:1.4;color:var(--soft)}
.kicker{font-size:34px;color:var(--accent);letter-spacing:.04em}
b{color:var(--accent);font-weight:700}
ul,ol{list-style:none;display:flex;flex-direction:column;gap:30px}
li{font-size:40px;line-height:1.38;color:var(--soft);padding-left:66px;position:relative}
ul li::before{content:">";position:absolute;left:0;color:var(--accent);font-weight:700}
ol{counter-reset:n}
ol li{counter-increment:n}
ol li::before{content:counter(n) ".";position:absolute;left:0;color:var(--accent);font-weight:700}
.big{font-family:VT323,monospace;font-size:380px;line-height:.8;color:var(--ink);text-shadow:0 0 40px rgba(61,255,122,.45)}
.quote{font-size:50px;line-height:1.35;color:var(--ink);border-left:6px solid var(--accent);padding-left:44px}
.cite{font-size:34px;color:var(--faint)}
.note{font-size:36px;line-height:1.4;color:var(--muted);border-top:2px solid var(--hair);padding-top:28px}
.test{font-size:38px;line-height:1.4;color:var(--muted);border:2px solid var(--rule);padding:26px 32px}
.test b{display:block;margin-bottom:8px;font-size:32px;letter-spacing:.06em}
.foot{display:flex;justify-content:space-between;align-items:flex-end;font-size:30px;color:var(--faint);border-top:2px solid var(--hair);padding-top:28px}
.foot .who{color:var(--soft)}
.url{font-size:34px;color:var(--accent);line-height:1.35}
.cta-btn{align-self:flex-start;background:var(--ink);color:var(--paper);font-weight:700;font-size:38px;padding:24px 40px}
.bar{position:absolute;left:0;bottom:0;height:10px;background:var(--accent);z-index:6;box-shadow:0 0 18px rgba(255,176,0,.6)}
.cta-ask{font-family:VT323,monospace;font-size:84px;line-height:1;color:var(--accent);text-shadow:0 0 24px rgba(255,176,0,.35)}
.sec{font-size:32px;color:var(--muted);line-height:1.45}
.swipe{font-size:38px;color:var(--accent)}
`;

function slideBody(s) {
  const parts = [];
  switch (s.type) {
    case 'hook':
      parts.push(`<p class="kicker">${esc(s.kicker)}</p><h1>${rich(s.title)}</h1><p class="sub">${rich(s.sub)}</p><p class="swipe">swipe →</p>`); break;
    case 'list':
      parts.push(`<p class="kicker">${esc(s.kicker)}</p><h2>${rich(s.title)}</h2><${s.ordered ? 'ol' : 'ul'}>${s.items.map((i) => `<li>${rich(i)}</li>`).join('')}</${s.ordered ? 'ol' : 'ul'}>`);
      if (s.test) parts.push(`<p class="test"><b>HOW TO CHECK</b>${rich(s.test)}</p>`);
      break;
    case 'stat':
      parts.push(`<p class="kicker">${esc(s.kicker)}</p><p class="big">${esc(s.stat)}</p><p class="sub">${rich(s.text)}</p><p class="note">${rich(s.note)}</p>`); break;
    case 'quote':
      parts.push(`<p class="kicker">${esc(s.kicker)}</p><p class="quote">“${rich(s.quote)}”</p><p class="cite">${esc(s.cite)}</p><p class="sub">${rich(s.text)}</p>`); break;
    case 'text':
      parts.push(`<p class="kicker">${esc(s.kicker)}</p><h2>${rich(s.title)}</h2>${s.paras.map((p) => `<p class="sub">${rich(p)}</p>`).join('')}${s.note ? `<p class="note">${rich(s.note)}</p>` : ''}${s.test ? `<p class="test"><b>HOW TO CHECK</b>${rich(s.test)}</p>` : ''}`); break;
    case 'cta':
      parts.push(`<p class="kicker">${esc(s.kicker)}</p><h2>${rich(s.title)}</h2><p class="cta-ask">${rich(s.ask)}</p><p class="sub">${rich(s.sub)}</p><p class="sec">${esc(s.secondary)}</p><p class="url">${esc(s.url).replace(/\//g, '/<wbr>')}</p>`); break;
  }
  return parts.join('');
}

const render = (deck) => {
  const n = deck.slides.length;
  return `<!doctype html><meta charset="utf-8"><style>${css}</style>` + deck.slides.map((s, i) => `
<section class="slide">
  <div class="top"><span class="path">${esc(deck.path)}</span><span>${String(i + 1).padStart(2, '0')}/${String(n).padStart(2, '0')}</span></div>
  <div class="body">${slideBody(s)}</div>
  <div class="bar" style="width:${Math.round(((i + 1) / n) * 100)}%"></div>
  <div class="foot"><span class="who">Bronson Harrington</span><span>bronson.co.za</span></div>
</section>`).join('');
};

const decksDir = resolve(here, 'decks'), outDir = resolve(here, 'out');
mkdirSync(outDir, { recursive: true });
const want = process.argv.slice(2);
const files = readdirSync(decksDir).filter((f) => f.endsWith('.json') && (!want.length || want.includes(f.replace('.json', ''))));
const browser = await chromium.launch();
for (const f of files) {
  const slug = f.replace('.json', '');
  const deck = JSON.parse(readFileSync(resolve(decksDir, f), 'utf8'));
  const htmlPath = resolve(outDir, `${slug}.html`);
  writeFileSync(htmlPath, render(deck));
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: resolve(outDir, `${slug}.pdf`), width: '1080px', height: '1350px', printBackground: true });
  const slides = await page.$$('.slide');
  for (let i = 0; i < slides.length; i++) await slides[i].screenshot({ path: resolve(outDir, `${slug}-${String(i + 1).padStart(2, '0')}.png`) });
  // overflow check: any slide whose content is taller than its box
  const over = await page.evaluate(() => [...document.querySelectorAll('.slide')].map((s, i) => { return s.scrollHeight > s.clientHeight + 2 || s.querySelector('.body').scrollHeight > s.querySelector('.body').clientHeight + 2 ? i + 1 : 0; }).filter(Boolean));
  console.log(`${slug}: ${slides.length} slides${over.length ? ' · OVERFLOW on slide ' + over.join(', ') : ''}`);
  await page.close();
}
await browser.close();
