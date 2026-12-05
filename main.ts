// news1205 — Sum up 5 December's world news in one image.
//
// The entry point copies the finished 1024x1024 image (entry.png,
// composed by gen_image.py: a media-generated Strait of Hormuz scene
// with a Pillow-drawn headline band, subline and ticker) into the
// grader's output folder as /output/entry.png. The picture is one
// editorial scene, not a grid: a US Navy destroyer patrolling the
// Strait of Hormuz at dusk while an oil tanker burns in the middle
// distance, sea mines bobbing on the water. Its contrast, in one
// line: cold dark sea and sky against the hot orange fire of the
// burning tanker. The headline names the day; the subline carries
// the lead story; the ticker names four more of the day's stories.
//
// Before copying, the program validates the file — PNG or JPEG
// magic, dimensions at most 1024x1024, and the 1 MiB size cap — so
// a broken or oversized image fails loudly here instead of silently
// at the gate. No network, no randomness, no clock: two runs
// produce the same file.
import { chmodSync, copyFileSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(HERE, "entry.png");
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const TARGET = join(OUT_DIR, "entry.png");
const MAX_BYTES = 1024 * 1024;

const bytes = readFileSync(SOURCE);
if (bytes.length > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB cap`);
}
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const JPEG_MAGIC = Buffer.from([0xff, 0xd8, 0xff]);
const isPng = bytes.subarray(0, 8).equals(PNG_MAGIC);
const isJpeg = bytes.subarray(0, 3).equals(JPEG_MAGIC);
if (!isPng && !isJpeg) {
  throw new Error("entry.png is neither a PNG nor a JPEG file");
}
let width: number;
let height: number;
if (isPng) {
  width = bytes.readUInt32BE(16);
  height = bytes.readUInt32BE(20);
} else {
  // JPEG: scan segments for the SOF marker carrying the dimensions.
  let offset = 2;
  width = 0;
  height = 0;
  while (offset + 9 <= bytes.length) {
    if (bytes[offset] !== 0xff) break;
    const marker = bytes[offset + 1];
    const length = bytes.readUInt16BE(offset + 2);
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      height = bytes.readUInt16BE(offset + 5);
      width = bytes.readUInt16BE(offset + 7);
      break;
    }
    offset += 2 + length;
  }
  if (width === 0 || height === 0) {
    throw new Error("entry.png (JPEG) has no readable SOF dimensions");
  }
}
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 cap`);
}

copyFileSync(SOURCE, TARGET);
chmodSync(TARGET, 0o644);
const written = statSync(TARGET).size;
console.log(`wrote ${TARGET} (${written} bytes, ${width}x${height}, ${isPng ? "PNG" : "JPEG"})`);
