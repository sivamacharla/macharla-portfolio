// Draws the pictures that contain the logo: the social preview, the home-screen icon and docs/brand/concepts.png.
//   node scripts/build-brand.mjs        needs Edge or Chrome, and the internet for the font
// The logo comes from app/icon.svg, so change that file and components/mark.tsx first.
import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const icon = (await readFile('app/icon.svg', 'utf8')).replace(/@media[^}]*\}[^}]*\}\}/, '');
const concept = async (file) => readFile(`docs/brand/${file}.svg`, 'utf8');
const dark = (svg) => svg.replaceAll('#18181c', '#ececef').replaceAll('#8a2c56', '#e78fb4');
const font = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400..700&display=block"><style>*{box-sizing:border-box;margin:0}body{font-family:"Instrument Sans";color:#18181c;background:#fff;-webkit-font-smoothing:antialiased}</style>';

const browser = await chromium.launch({ channel: process.env.E2E_BROWSER ?? (process.platform === 'win32' ? 'msedge' : 'chrome') });
async function draw(path, width, height, html) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(font + html, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path });
  await page.close();
}

const names = ['concept-1-monogram', 'concept-2-geometric', 'concept-3-wordmark'];
const concepts = await Promise.all(names.map(concept));
const sizes = [['height:84px', 'height:20px'], ['height:92px', 'height:20px'], ['height:52px', 'height:18px']];
const size = (svg, style) => svg.replace('<svg', `<svg style="${style};display:block"`);
const row = (change, colors) => `<div style="display:grid;grid-template-columns:repeat(3,1fr);${colors}">${concepts
  .map((svg, i) => `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;height:230px">${size(change(svg), sizes[i][0])}${size(change(svg), sizes[i][1])}</div>`)
  .join('')}</div>`;

await Promise.all([
  draw('app/apple-icon.png', 180, 180, `<div style="display:grid;place-items:center;height:180px">${size(icon, 'width:132px')}</div>`),
  draw(
    'app/opengraph-image.png',
    1200,
    630,
    `<div style="display:flex;flex-direction:column;justify-content:space-between;height:630px;padding:72px 80px"><div>${size(icon, 'width:120px;margin:-20px 0 -20px -8px')}</div><div><p style="font-size:136px;font-weight:600;letter-spacing:-.045em;line-height:1">Macharla Vimjam</p><p style="margin-top:32px;font-size:42px;font-weight:500;color:#8a2c56">AI Engineer &amp; Full-Stack Software Engineer</p></div></div>`,
  ),
  draw(
    'docs/brand/concepts.png',
    1200,
    530,
    `<div style="display:grid;grid-template-columns:repeat(3,1fr);height:70px;align-items:center;text-align:center;font-weight:500"><p>1. Monogram, one line</p><p>2. Geometric lettermark</p><p>3. Wordmark</p></div>${row((s) => s, 'background:#fff')}${row(dark, 'background:#121215')}`,
  ),
]);
await browser.close();
