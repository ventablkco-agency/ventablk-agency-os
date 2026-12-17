// node make-pdf.mjs <client-folder> [doc ...]   e.g. node make-pdf.mjs clients/example
// Writes <client-folder>/pdf/<doc>.pdf and lists any field still empty.
// Works anywhere: `npm i -D playwright-core` (or set PLAYWRIGHT_CORE to its index.mjs), and CHROME_PATH to any Chrome.
const pwPath = process.env.PLAYWRIGHT_CORE || 'playwright-core';
const { chromium } = await import(pwPath)
  .catch(() => { console.error('Needs playwright-core: run `npm i -D playwright-core` or set PLAYWRIGHT_CORE.'); process.exit(1); });
import path from 'path'; import fs from 'fs'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
const [dir='clients/example', ...docs] = process.argv.slice(2);
const list = docs.length ? docs : ['proposal','agreement','invoice','welcome'];
const out = path.join(here, dir, 'pdf'); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}) });
const p = await b.newPage();
for (const d of list) {
  await p.goto('file://' + path.join(here, d + '.html') + '?data=' + encodeURIComponent(path.join(here, dir, 'data.js')));
  await p.evaluate(() => document.fonts.ready);
  const missing = await p.$$eval('.missing', els => [...new Set(els.map(e => e.textContent))]);
  await p.pdf({ path: path.join(out, d + '.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
  console.log(d.padEnd(10), missing.length ? 'TO FILL: ' + missing.join(' ') : 'complete');
}
await b.close();
