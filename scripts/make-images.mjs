// Generuje public/og-image.png (1200×630) i public/apple-touch-icon.png (180×180)
// z SVG złożonego z kształtów logo, granatowego tła z siatką i tekstów w kroju Arial.
// Uruchomienie: npm run images (sharp jest w zależnościach Astro).
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const publicDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');

const NAVY = '#091330';
const FAZA = '#e0222f';
const INK = '#f2f5fc';
const INK2 = '#b9c5e0';

// Sygnet ITECH ze SPEC 4.4 (viewBox 0 0 518 100).
const sygnet = (x, y, skala, fill) => `
  <g transform="translate(${x} ${y}) scale(${skala})" fill="${fill}">
    <rect x="0" y="0" width="28" height="100"/>
    <rect x="42" y="0" width="110" height="28"/><rect x="83" y="0" width="28" height="100"/>
    <rect x="166" y="0" width="28" height="100"/><rect x="166" y="0" width="104" height="26"/>
    <rect x="166" y="37" width="94" height="26"/><rect x="166" y="74" width="104" height="26"/>
    <path d="M392 0H300Q284 0 284 16V84Q284 100 300 100H392V74H312V26H392Z"/>
    <rect x="406" y="0" width="28" height="100"/><rect x="490" y="0" width="28" height="100"/>
    <rect x="406" y="37" width="112" height="26"/>
  </g>`;

const siatka = (szer, wys, oczko) => {
  let linie = '';
  for (let x = oczko; x < szer; x += oczko) linie += `<line x1="${x}" y1="0" x2="${x}" y2="${wys}"/>`;
  for (let y = oczko; y < wys; y += oczko) linie += `<line x1="0" y1="${y}" x2="${szer}" y2="${y}"/>`;
  return `<g stroke="#5b93ff" stroke-opacity="0.075" stroke-width="1">${linie}</g>`;
};

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${NAVY}"/>
  ${siatka(1200, 630, 40)}
  ${sygnet(80, 120, 1.1, FAZA)}
  <g font-family="Arial, Helvetica, sans-serif">
    <text x="82" y="306" font-size="44" font-weight="bold" fill="${INK}">Usługi elektrotechniczne</text>
    <text x="82" y="376" font-size="34" fill="${INK2}">Elektryk automatyk</text>
    <text x="82" y="424" font-size="34" fill="${INK2}">Tomaszów Mazowiecki i okolice</text>
    <text x="82" y="512" font-size="44" font-weight="bold" fill="${INK}">tel. 504 408 171</text>
  </g>
</svg>`;

const ikonaSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="${NAVY}"/>
  <rect x="10" y="14" width="10" height="36" fill="${FAZA}"/>
  <rect x="26" y="14" width="30" height="10" fill="${INK}"/>
  <rect x="36" y="14" width="10" height="36" fill="${INK}"/>
</svg>`;

const og = await sharp(Buffer.from(ogSvg)).png().toBuffer();
await writeFile(path.join(publicDir, 'og-image.png'), og);
console.log('Zapisano public/og-image.png (1200×630)');

const ikona = await sharp(Buffer.from(ikonaSvg)).png().toBuffer();
await writeFile(path.join(publicDir, 'apple-touch-icon.png'), ikona);
console.log('Zapisano public/apple-touch-icon.png (180×180)');
