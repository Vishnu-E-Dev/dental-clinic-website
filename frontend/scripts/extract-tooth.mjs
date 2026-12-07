import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const src = path.resolve(
  "C:/Users/Acer/.cursor/projects/d-Vishnu-D-Dental-Clinic/assets/image-f053a51b-20bf-4da9-b517-5942c1baea57.png",
);
const out = path.resolve(__dirname, "../public/images/tooth-loader-exact.png");

const { data, info } = await sharp(src)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
const px = Buffer.from(data);
const cx = Math.floor(width / 2);
const cy = Math.floor(height / 2);

// Sample background color from corners
function sample(x, y) {
  const o = (y * width + x) * channels;
  return [px[o], px[o + 1], px[o + 2]];
}
const corners = [
  sample(2, 2),
  sample(width - 3, 2),
  sample(2, height - 3),
  sample(width - 3, height - 3),
];
const bg = corners
  .reduce((a, c) => [a[0] + c[0], a[1] + c[1], a[2] + c[2]], [0, 0, 0])
  .map((v) => v / corners.length);

for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const o = (y * width + x) * channels;
    const r = px[o];
    const g = px[o + 1];
    const b = px[o + 2];
    const dr = r - bg[0];
    const dg = g - bg[1];
    const db = b - bg[2];
    const dist = Math.sqrt(dr * dr + dg * dg + db * db);

    // Distance from center — tooth sits in the middle
    const dx = (x - cx) / (width * 0.22);
    const dy = (y - cy) / (height * 0.28);
    const inToothZone = dx * dx + dy * dy < 1;

    // Tooth is brighter / less blue than the frosted ring
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    const blueBias = b - (r + g) / 2;
    const looksLikeTooth =
      inToothZone &&
      lum > 200 &&
      blueBias < 18 &&
      Math.abs(r - g) < 28 &&
      dist > 12;

    if (!looksLikeTooth) {
      // Soft edge: keep partial alpha near tooth body
      if (inToothZone && lum > 210 && dist > 8) {
        px[o + 3] = Math.min(255, Math.max(0, Math.round((dist - 8) * 18)));
      } else {
        px[o + 3] = 0;
      }
    }
  }
}

let minX = width;
let minY = height;
let maxX = 0;
let maxY = 0;
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    if (px[(y * width + x) * channels + 3] > 20) {
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    }
  }
}

const pad = 4;
minX = Math.max(0, minX - pad);
minY = Math.max(0, minY - pad);
maxX = Math.min(width - 1, maxX + pad);
maxY = Math.min(height - 1, maxY + pad);

await sharp(px, { raw: { width, height, channels } })
  .extract({
    left: minX,
    top: minY,
    width: maxX - minX + 1,
    height: maxY - minY + 1,
  })
  .resize({ width: 160, height: 190, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(out);

console.log("wrote", out, `${maxX - minX + 1}x${maxY - minY + 1}`);
