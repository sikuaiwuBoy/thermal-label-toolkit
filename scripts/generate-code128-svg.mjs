#!/usr/bin/env node
/**
 * Zero-dependency ISO/IEC 15417 Code 128B SVG generator.
 * Usage: node scripts/generate-code128-svg.mjs X001PC94DEMO [output.svg]
 */
import { writeFileSync } from 'node:fs';

const CODE128_PATTERNS = [
  '212222', '222122', '222221', '121223', '121322', '131222', '122213', '122312',
  '132212', '221213', '221312', '231212', '112232', '122132', '122231', '113222',
  '123122', '123221', '223211', '221132', '221231', '213212', '223112', '312131',
  '311222', '321122', '321221', '312212', '322112', '322211', '212123', '212321',
  '232121', '111323', '131123', '131321', '112313', '132113', '132311', '211313',
  '231113', '231311', '112133', '112331', '132131', '113123', '113321', '133121',
  '313121', '211331', '231131', '213113', '213311', '213131', '311123', '311321',
  '331121', '312113', '312311', '332111', '314111', '221411', '431111', '111224',
  '111422', '121124', '121421', '141122', '141221', '112214', '112412', '122114',
  '122411', '142112', '142211', '241211', '221114', '413111', '241112', '134111',
  '111242', '121142', '121241', '114212', '124112', '124211', '411212', '421112',
  '421211', '212141', '214121', '412121', '111143', '111341', '131141', '114113',
  '114311', '411113', '411311', '113141', '114131', '311141', '411131', '211412',
  '211214', '211232', '2331112',
];

function encodeCode128B(text) {
  const codes = [104];
  for (let i = 0; i < text.length; i++) {
    const ch = text.charCodeAt(i);
    if (ch < 32 || ch > 126) throw new Error(`Unsupported ASCII char: ${text[i]}`);
    codes.push(ch - 32);
  }
  const sum = codes.reduce((acc, c, i) => acc + (i === 0 ? c : c * i), 0);
  codes.push(sum % 103, 106);
  return codes
    .map((c) =>
      CODE128_PATTERNS[c]
        .split('')
        .map((d, idx) => (idx % 2 === 0 ? '1' : '0').repeat(Number(d)))
        .join('')
    )
    .join('');
}

const [, , input = '', outFile] = process.argv;
if (!input.trim()) {
  console.error('Usage: node scripts/generate-code128-svg.mjs <VALUE> [output.svg]');
  process.exit(1);
}

const val = input.trim();
const mods = encodeCode128B(val);
const quiet = 10;
const mw = 2;
const barH = 72;
const width = (mods.length + quiet * 2) * mw;
const height = barH + 28;
const rects = [];
let start = -1;
for (let i = 0; i <= mods.length; i++) {
  const on = i < mods.length && mods[i] === '1';
  if (on && start === -1) start = i;
  else if (!on && start !== -1) {
    rects.push(`<rect x="${(quiet + start) * mw}" y="4" width="${(i - start) * mw}" height="${barH}" fill="#0f172a"/>`);
    start = -1;
  }
}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <rect width="${width}" height="${height}" fill="#ffffff"/>
  ${rects.join('\n  ')}
  <text x="${width / 2}" y="${barH + 20}" text-anchor="middle" font-family="monospace" font-size="13" fill="#0f172a">${esc(val)}</text>
</svg>\n`;

if (outFile) {
  writeFileSync(outFile, svg, 'utf8');
  console.log(`Wrote ${outFile} (${mods.length} modules)`);
} else {
  process.stdout.write(svg);
}
