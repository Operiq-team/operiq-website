/**
 * Display-size copies of the partner badges.
 * Source files in public/brand/partners/*.png stay untouched.
 * Heights match the CSS mark: 48px, 56px, 72px, plus the 2x files.
 * Encoding is lossless WebP of a Lanczos resize, so the pixels match that resize exactly.
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const sourceDir = path.resolve("public/brand/partners");
const outDir = path.join(sourceDir, "display");
const badges = [
  ["milestone-systems-partner.png", 1186, 1196],
  ["axis-communications-partner.png", 1212, 1471],
  ["hanwha-vision-step-partner.png", 1082, 809],
];
const heights = [48, 56, 72, 96, 112, 144];

await mkdir(outDir, { recursive: true });

for (const [file, sourceWidth, sourceHeight] of badges) {
  const base = file.replace(/\.png$/, "");
  for (const height of heights) {
    const width = Math.max(1, Math.round((height * sourceWidth) / sourceHeight));
    const destination = path.join(outDir, `${base}-${height}.webp`);
    await sharp(path.join(sourceDir, file))
      .resize(width, height, { fit: "fill", kernel: "lanczos3" })
      .webp({ lossless: true, effort: 6 })
      .toFile(destination);
    const meta = await sharp(destination).metadata();
    console.log(`${path.basename(destination)} ${meta.width}x${meta.height}`);
  }
}
