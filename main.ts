// news1205 — one image that sums up 5 December's world news.
//
// The deliverable is entry.png (1024x1024, already composed): a single
// editorial scene for the Strait of Hormuz story — a US destroyer at
// dusk, a burning tanker, sea mines on the water — with a headline
// band ("THE STRAIT STILL BURNS"), a subline for the lead story and a
// ticker naming four more stories from the day. This program's job is
// only to check that image and hand it to the grader: it reads
// entry.png, proves it is a real PNG or JPEG inside the size caps,
// and copies it to $MAKEFUN_OUTPUT_DIR/entry.png.
//
// The checks are strict on purpose. A corrupt file, a wrong format,
// an oversized file or an over-large frame all fail here with a clear
// message, instead of passing silently and failing at the gate.
// Nothing here touches the network, the clock or any randomness, so
// two runs of the same entry produce the same output byte for byte.
import { chmodSync, copyFileSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE_PATH = join(HERE, "entry.png");
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.png");

// The competition caps the image at 1 MiB and at 1024 pixels a side.
const SIZE_LIMIT = 1 << 20;
const SIDE_LIMIT = 1024;

function die(message: string): never {
  throw new Error(`entry.png rejected: ${message}`);
}

function pngSize(buf: Buffer): { width: number; height: number } {
  // A PNG stores its width and height in the IHDR chunk, bytes 16-23.
  if (buf.length < 24) die("PNG file is too short to hold an IHDR chunk");
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function jpegSize(buf: Buffer): { width: number; height: number } {
  // A JPEG stores its dimensions in the first Start-Of-Frame segment.
  // Walk the segment chain (each segment: 0xFF, marker, 2-byte length)
  // until a SOF marker (0xC0-0xCF except the Huffman/table markers)
  // gives the height and width.
  let pos = 2;
  while (pos + 9 <= buf.length) {
    if (buf[pos] !== 0xff) break;
    const marker = buf[pos + 1];
    const segLen = buf.readUInt16BE(pos + 2);
    const isSof =
      marker >= 0xc0 &&
      marker <= 0xcf &&
      marker !== 0xc4 &&
      marker !== 0xc8 &&
      marker !== 0xcc;
    if (isSof) {
      return { height: buf.readUInt16BE(pos + 5), width: buf.readUInt16BE(pos + 7) };
    }
    pos += 2 + segLen;
  }
  die("JPEG file has no readable Start-Of-Frame dimensions");
}

function identify(buf: Buffer): { kind: "PNG" | "JPEG"; width: number; height: number } {
  const pngSig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const jpgSig = Buffer.from([0xff, 0xd8, 0xff]);
  if (buf.subarray(0, 8).equals(pngSig)) {
    return { kind: "PNG", ...pngSize(buf) };
  }
  if (buf.subarray(0, 3).equals(jpgSig)) {
    return { kind: "JPEG", ...jpegSize(buf) };
  }
  die("file is neither a PNG nor a JPEG image");
}

const image = readFileSync(SOURCE_PATH);
if (image.length > SIZE_LIMIT) {
  die(`file is ${image.length} bytes, over the 1 MiB cap`);
}
const { kind, width, height } = identify(image);
if (width > SIDE_LIMIT || height > SIDE_LIMIT) {
  die(`frame is ${width}x${height}, over the 1024x1024 cap`);
}

copyFileSync(SOURCE_PATH, OUTPUT_PATH);
chmodSync(OUTPUT_PATH, 0o644);
const outBytes = statSync(OUTPUT_PATH).size;
console.log(`wrote ${OUTPUT_PATH} (${outBytes} bytes, ${width}x${height} ${kind})`);
