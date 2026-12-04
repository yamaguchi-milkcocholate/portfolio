// 職務経歴書の原稿（職務経歴書.md）から PDF を作る。
// 使い方: node pdf/v3/build_pdf.mjs
// 出力: pdf/v3/<作成日>_職務経歴書.pdf（作成日は原稿の「作成日: 2026年12月4日」から取る）
//
// 部品は pdf/v1 に入っている marked と playwright-chromium を使う（pdf/v1 で npm install 済みであること）。
// 色と書体はサイトの assets/css/site.css に合わせ、A4 の縦にする。

import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(join(here, '../v1/package.json'));
const { marked } = require('marked');
const { chromium } = require('playwright-chromium');

const md = readFileSync(join(here, '職務経歴書.md'), 'utf8');
const m = md.match(/作成日:\s*(\d{4})年(\d{1,2})月(\d{1,2})日/);
if (!m) throw new Error('原稿に「作成日: YYYY年M月D日」が無い');
const stamp = `${m[1]}${m[2].padStart(2, '0')}${m[3].padStart(2, '0')}`;
const out = join(here, `${stamp}_職務経歴書.pdf`);

const css = `
  @page { size: A4; margin: 16mm 16mm 18mm; }
  :root { --ink: #14161a; --muted: #5a5e66; --line: #e0dcd2; --accent: oklch(0.52 0.15 258); }
  body { font-family: "Hiragino Sans", "IBM Plex Sans JP", "Noto Sans JP", sans-serif; color: var(--ink);
         font-size: 9.6pt; line-height: 1.7; margin: 0; }
  h1 { font-size: 18pt; letter-spacing: 0.08em; margin: 0 0 4mm; padding-bottom: 2mm; border-bottom: 2px solid var(--ink); }
  h1 + p { color: var(--muted); margin: 0 0 6mm; }
  h2 { font-size: 11.5pt; color: var(--accent); margin: 7mm 0 2.5mm; padding-bottom: 1mm; border-bottom: 1px solid var(--line);
       break-after: avoid; }
  h3 { font-size: 10.4pt; margin: 4.5mm 0 1.5mm; break-after: avoid; }
  p { margin: 1.2mm 0; }
  ul { margin: 1mm 0 1.5mm; padding-left: 5mm; }
  li { margin: 0.4mm 0; }
  li > ul { margin: 0.3mm 0; }
  strong { font-weight: 700; }
  h3 + p > strong:only-child, p > strong:only-child { display: block; margin-top: 2mm; }
  h3, h3 + p, h3 + ul { break-inside: avoid; }
`;

// 原稿の 2 行目「作成日」と 3 行目「氏名」は 1 行にまとめて表示する
const body = marked.parse(md.replace(/^(作成日:.*)\n(氏名:.*)$/m, '$1　／　$2'));
const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>${css}</style></head><body>${body}</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html, { waitUntil: 'load' });
await page.pdf({
  path: out,
  format: 'A4',
  printBackground: true,
  displayHeaderFooter: true,
  headerTemplate: '<span></span>',
  footerTemplate: '<div style="width:100%;font-size:7pt;color:#8a8e96;text-align:center;font-family:Hiragino Sans,sans-serif;"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
  margin: { top: '16mm', bottom: '18mm', left: '16mm', right: '16mm' },
});
await browser.close();
console.log(`書き出した: ${out}`);
console.log(pathToFileURL(out).href);
