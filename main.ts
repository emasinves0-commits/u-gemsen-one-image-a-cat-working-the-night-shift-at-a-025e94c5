// One Image: A Cat Working the Night Shift at a Convenience Store
//
// The picture ships in this repository as nightshift.jpg (1024x1024): a grey
// cat cashier in a red vest, chin propped on one paw and the other resting on
// the barcode scanner at 3 a.m., beneath a wall of twelve framed employee-of-
// the-month portraits — every one of them the same cat, in the same bored
// pose. This program copies those exact bytes to /output/entry.png, so every
// run produces the identical image. Node and bun both run it; only node
// builtins are used, and no network is touched.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "nightshift.jpg");
const outputDir = "/output";
const outputPath = join(outputDir, "entry.png");

if (!existsSync(source)) {
  throw new Error(`missing picture beside main.ts: ${source}`);
}

const picture = readFileSync(source);

// A JPEG starts with the SOI marker FF D8 and ends with EOI FF D9. Refuse to
// write anything else, so a truncated checkout fails loudly instead of
// silently entering a broken image.
const looksLikeJpeg =
  picture.length > 4 &&
  picture[0] === 0xff &&
  picture[1] === 0xd8 &&
  picture[picture.length - 2] === 0xff &&
  picture[picture.length - 1] === 0xd9;

if (!looksLikeJpeg) {
  throw new Error("nightshift.jpg is not a whole JPEG");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, picture);

console.log(`wrote ${outputPath} (${picture.length} bytes)`);
