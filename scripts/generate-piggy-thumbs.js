/**
 * Build-time script: generates WebP thumbnails (190px width) from public/piggy-shots
 * for use on the Piggy page to reduce payload. Run before build.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const sourceDir = path.join(projectRoot, "public", "piggy-shots");
const thumbsDir = path.join(projectRoot, "public", "piggy-shots", "thumbs");

const THUMB_WIDTH = 190; // 2x display size (95px) for retina
const WEBP_QUALITY = 80;

const piggyRe = /^piggy(\d{3})\.(jpe?g|JPG)$/i;

if (!fs.existsSync(sourceDir)) {
  console.warn(
    "[generate-piggy-thumbs] public/piggy-shots not found, skipping."
  );
  process.exit(0);
}

if (!fs.existsSync(thumbsDir)) {
  fs.mkdirSync(thumbsDir, { recursive: true });
}

const files = fs
  .readdirSync(sourceDir)
  .filter((f) => piggyRe.test(f))
  .sort((a, b) => {
    const nA = parseInt(a.match(piggyRe)[1], 10);
    const nB = parseInt(b.match(piggyRe)[1], 10);
    return nA - nB;
  });

if (files.length === 0) {
  console.warn("[generate-piggy-thumbs] No piggy images found.");
  process.exit(0);
}

async function generate() {
  for (const file of files) {
    const num = file.match(piggyRe)[1];
    const srcPath = path.join(sourceDir, file);
    const outPath = path.join(thumbsDir, `piggy${num}.webp`);
    await sharp(srcPath)
      .resize(THUMB_WIDTH, null, { withoutEnlargement: true })
      .webp({ quality: WEBP_QUALITY })
      .toFile(outPath);
    console.log(`[generate-piggy-thumbs] ${file} -> piggy${num}.webp`);
  }
  console.log(
    `[generate-piggy-thumbs] Done. ${files.length} thumbnails in public/piggy-shots/thumbs/`
  );
}

generate().catch((err) => {
  console.error("[generate-piggy-thumbs]", err);
  process.exit(1);
});
