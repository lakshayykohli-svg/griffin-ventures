import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const PHOTOS_DIR = path.join(ROOT, "public", "assets", "photos");
const OUT_DIR = path.join(ROOT, "public", "assets", "optimized");
const MANIFEST_PATH = path.join(ROOT, "src", "data", "optimizedImages.json");

const WIDTHS = [640, 1280, 2400];
const VALID_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".tiff"]);

async function run() {
  const manifest = {};

  if (!fs.existsSync(PHOTOS_DIR)) {
    fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });
    fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n", "utf8");
    console.log("[prebuild-images] No /public/assets/photos directory found. Using ImageSlot fallback frames.");
    return;
  }

  const files = fs
    .readdirSync(PHOTOS_DIR)
    .filter((f) => VALID_EXT.has(path.extname(f).toLowerCase()));

  if (files.length === 0) {
    fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n", "utf8");
    console.log("[prebuild-images] /public/assets/photos is empty. Using ImageSlot fallback frames.");
    return;
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });

  for (const file of files) {
    const ext = path.extname(file);
    const slug = path.basename(file, ext);
    const inputPath = path.join(PHOTOS_DIR, file);
    const meta = await sharp(inputPath).metadata();
    const origWidth = meta.width ?? 2400;

    manifest[slug] = {
      width: origWidth,
      height: meta.height ?? 1600,
      avif: [],
      webp: [],
    };

    for (const targetW of WIDTHS) {
      const w = Math.min(targetW, origWidth);
      const avifName = `${slug}-${targetW}.avif`;
      const webpName = `${slug}-${targetW}.webp`;

      await sharp(inputPath)
        .resize({ width: w, withoutEnlargement: true })
        .avif({ quality: 62 })
        .toFile(path.join(OUT_DIR, avifName));

      await sharp(inputPath)
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(path.join(OUT_DIR, webpName));

      manifest[slug].avif.push({ width: w, path: `/assets/optimized/${avifName}` });
      manifest[slug].webp.push({ width: w, path: `/assets/optimized/${webpName}` });
    }
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n", "utf8");
  console.log(`[prebuild-images] Optimized ${files.length} photo(s) into AVIF & WebP.`);
}

run().catch((err) => {
  console.error("[prebuild-images] Failed:", err);
  process.exit(1);
});
