// Builds src/content/media-manifest.json: width/height for every bundled image,
// so layouts can reserve the right aspect ratio before images load.
import sharp from "sharp";
import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("public");
const out = {};
async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) await walk(p);
    else if (/\.(jpe?g|png|webp)$/i.test(e.name)) {
      const m = await sharp(p).metadata();
      out["/" + path.relative(root, p).split(path.sep).join("/")] = [m.width, m.height];
    }
  }
}
await walk(path.join(root, "media"));
await writeFile("src/content/media-manifest.json", JSON.stringify(out, null, 0));
console.log(Object.keys(out).length, "images");
