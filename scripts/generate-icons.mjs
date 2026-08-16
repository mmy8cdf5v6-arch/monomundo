/**
 * Uygulama simgelerini üretir (bağımlılık kullanmadan, ham PNG yazarak).
 *   node scripts/generate-icons.mjs
 * Çıktı: public/icons/icon-192.png, icon-512.png, apple-touch-icon.png
 */
import { deflateSync } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT_DIR = join(
  dirname(fileURLToPath(import.meta.url)),
  "..",
  "public",
  "icons",
);

const BACKGROUND = [12, 59, 54];
const BAR = [79, 209, 192];
const ACCENT = [224, 164, 88];

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, crc]);
}

function png(size, pixelAt) {
  const raw = Buffer.alloc((size * 3 + 1) * size);
  let offset = 0;
  for (let y = 0; y < size; y += 1) {
    raw[offset] = 0; // filtre: none
    offset += 1;
    for (let x = 0; x < size; x += 1) {
      const [r, g, b] = pixelAt(x, y);
      raw[offset] = r;
      raw[offset + 1] = g;
      raw[offset + 2] = b;
      offset += 3;
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit derinliği
  ihdr[9] = 2; // renk tipi: truecolor
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

/** Yükselen üç sütun ve üstünde bir eğilim çizgisi. */
function draw(size) {
  const unit = size / 100;
  const bars = [
    { x: 22, w: 14, h: 26 },
    { x: 43, w: 14, h: 42 },
    { x: 64, w: 14, h: 58 },
  ];
  const baseline = 74;

  return (x, y) => {
    const px = x / unit;
    const py = y / unit;

    for (const bar of bars) {
      if (
        px >= bar.x &&
        px <= bar.x + bar.w &&
        py <= baseline &&
        py >= baseline - bar.h
      ) {
        return BAR;
      }
    }

    // 22,40 ile 78,20 arasında ilerleyen eğilim çizgisi.
    if (px >= 20 && px <= 80) {
      const lineY = 40 - ((px - 20) / 60) * 20;
      if (Math.abs(py - lineY) <= 2.4) return ACCENT;
    }

    // Taban çizgisi.
    if (py >= baseline && py <= baseline + 2.5 && px >= 18 && px <= 82)
      return ACCENT;

    return BACKGROUND;
  };
}

mkdirSync(OUT_DIR, { recursive: true });

for (const [name, size] of [
  ["icon-192.png", 192],
  ["icon-512.png", 512],
  ["apple-touch-icon.png", 180],
]) {
  writeFileSync(join(OUT_DIR, name), png(size, draw(size)));
  console.log(`yazıldı: public/icons/${name} (${size}×${size})`);
}
