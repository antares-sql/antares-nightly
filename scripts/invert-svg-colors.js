#!/usr/bin/env node
// Inverts every hex color (#RGB / #RRGGBB) in the given SVG files, in place.
// Used to produce the "negative" Antares logo for nightly builds.
// Pure black/white fills are kept: they are the monochrome silhouettes of
// logo-light.svg / logo-dark.svg, whose color depends on the app theme
// (inverting them swaps the light and dark silhouettes).
// Usage: node invert-svg-colors.js file1.svg [file2.svg ...]
'use strict';
const fs = require('fs');

const HEX_COLOR = /#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g;
const MONOCHROME = /^(0{3}|0{6}|f{3}|f{6})$/i;
const FILL_BEFORE = /fill\s*[:=]\s*["']?$/i;

function invert (_match, hex) {
   if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
   const inverted = (0xFFFFFF ^ parseInt(hex, 16)).toString(16).padStart(6, '0');
   return `#${inverted.toUpperCase()}`;
}

const files = process.argv.slice(2);
if (!files.length) {
   console.error('Usage: invert-svg-colors.js <file.svg>...');
   process.exit(1);
}

for (const file of files) {
   const source = fs.readFileSync(file, 'utf8');
   let count = 0;
   const result = source.replace(HEX_COLOR, (...args) => {
      const [match, hex, offset] = args;
      if (MONOCHROME.test(hex) && FILL_BEFORE.test(source.slice(Math.max(0, offset - 12), offset)))
         return match;
      count++;
      return invert(...args);
   });
   if (count === 0) {
      console.error(`${file}: no hex colors found`);
      process.exit(1);
   }
   fs.writeFileSync(file, result);
   console.log(`${file}: ${count} colors inverted`);
}
