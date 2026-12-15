import sharp from "sharp";
import { readdir } from "node:fs/promises";
import path from "node:path";

const SRC = "src/assets";
const MAX_WIDTH = 1200;
const EXT = /\.(png|jpe?g)$/i;

for (const file of (await readdir(SRC)).filter((f) => EXT.test(f))) {
  const out = path.join(SRC, file.replace(EXT, ".webp"));
  const info = await sharp(path.join(SRC, file))
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(out);
  console.log(`${file} → ${path.basename(out)} (${Math.round(info.size / 1024)} KB)`);
}