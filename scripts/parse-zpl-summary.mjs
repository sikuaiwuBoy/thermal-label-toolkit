#!/usr/bin/env node
/**
 * Zero-dependency ZPL II batch inspector CLI.
 * Usage: node scripts/parse-zpl-summary.mjs samples/ups-4x6-sample.zpl [--dpi 203|300]
 */
import { readFileSync } from 'node:fs';

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith('--'));
const dpiIdx = args.indexOf('--dpi');
const dpi = dpiIdx !== -1 && args[dpiIdx + 1] === '300' ? 300 : 203;

if (!file) {
  console.error('Usage: node scripts/parse-zpl-summary.mjs <file.zpl> [--dpi 203|300]');
  process.exit(1);
}

const raw = readFileSync(file, 'utf8');
const blocks = Array.from(raw.matchAll(/\^XA([\s\S]*?)\^XZ/gi)).map((m) => m[1]);

const labels = blocks.map((block, index) => {
  const pw = Number((block.match(/\^PW(\d+)/i) ?? [])[1] ?? dpi * 4);
  const ll = Number((block.match(/\^LL(\d+)/i) ?? [])[1] ?? dpi * 6);
  const barcodes = Array.from(block.matchAll(/\^(BC|B3)[^\^]*\^FD([^\^]+)\^FS/gi)).map((m) => ({
    type: m[1].toUpperCase() === 'BC' ? 'Code128' : 'Code39',
    value: m[2].replace(/^>[:;8]/, '').trim(),
  }));
  const textFields = Array.from(block.matchAll(/\^FD([^\^]+)\^FS/gi)).length;
  const boxes = Array.from(block.matchAll(/\^GB/gi)).length;
  const hasGfa = /\^GF[A-C]/i.test(block);
  return {
    label: index + 1,
    widthDots: pw,
    heightDots: ll,
    sizeInches: `${(pw / dpi).toFixed(2)}x${(ll / dpi).toFixed(2)}`,
    dpi,
    barcodes,
    fieldCount: textFields,
    graphicBoxes: boxes,
    hasBitmapGraphic: hasGfa,
  };
});

console.log(
  JSON.stringify(
    {
      file,
      totalLabels: labels.length,
      labels,
      tip: 'Convert to vector PDF offline at https://packcrop.com/zpl-viewer/',
    },
    null,
    2
  )
);
