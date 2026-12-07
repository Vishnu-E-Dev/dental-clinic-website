import sharp from "sharp";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.resolve(
  "C:/Users/Acer/.cursor/projects/d-Vishnu-D-Dental-Clinic/assets",
);
const outDir = path.resolve(__dirname, "../public/images/smile-gallery");

const afterSrc = path.join(assetsDir, "whitening-after-ultra.jpg");
const afterOut = path.join(outDir, "whitening-after-v10.jpg");
const beforeOut = path.join(outDir, "whitening-before-v10.jpg");

fs.mkdirSync(outDir, { recursive: true });

function isLikelyTooth(r, g, b) {
  const brightness = (r + g + b) / 3;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const sat = max === 0 ? 0 : (max - min) / max;
  return (
    brightness > 150 &&
    sat < 0.22 &&
    Math.abs(r - g) < 24 &&
    r - b < 40 &&
    b > 115 &&
    r > 140 &&
    g > 135
  );
}

function realisticCreamStain(data, width, height) {
  const x0 = Math.floor(width * 0.34);
  const x1 = Math.floor(width * 0.66);
  const y0 = Math.floor(height * 0.5);
  const y1 = Math.floor(height * 0.7);

  for (let y = y0; y < y1; y += 1) {
    for (let x = x0; x < x1; x += 1) {
      const i = (y * width + x) * 3;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      if (!isLikelyTooth(r, g, b)) continue;

      const brightness = (r + g + b) / 3;
      const depth = 1 - Math.min(1, Math.max(0, (brightness - 145) / 100));
      const mix = 0.4 + depth * 0.32;

      const creamR = 226 - depth * 18;
      const creamG = 194 - depth * 28;
      const creamB = 144 - depth * 42;

      let nr = r * (1 - mix) + creamR * mix;
      let ng = g * (1 - mix) + creamG * mix;
      let nb = b * (1 - mix) + creamB * mix;

      const m = 0.9 - depth * 0.08;
      const lum = brightness / 255;
      nr *= m + (1 - m) * lum;
      ng *= m + (1 - m) * lum;
      nb *= m - 0.06 + (1 - (m - 0.06)) * lum;

      const grain = (((x * 13 + y * 29) % 9) - 4) * 0.45;
      nr += grain;
      ng += grain * 0.65;
      nb += grain * 0.3;

      data[i] = Math.max(0, Math.min(255, Math.round(nr)));
      data[i + 1] = Math.max(0, Math.min(255, Math.round(ng)));
      data[i + 2] = Math.max(0, Math.min(255, Math.round(nb)));
    }
  }
}

const prepared = sharp(afterSrc)
  .resize(1400, 1050, { fit: "cover", position: "centre" })
  .removeAlpha();

await prepared
  .clone()
  .sharpen({ sigma: 0.3 })
  .jpeg({ quality: 96, mozjpeg: true })
  .toFile(afterOut);

const { data, info } = await prepared
  .clone()
  .raw()
  .toBuffer({ resolveWithObject: true });

realisticCreamStain(data, info.width, info.height);

await sharp(data, {
  raw: { width: info.width, height: info.height, channels: 3 },
})
  .jpeg({ quality: 96, mozjpeg: true })
  .toFile(beforeOut);

console.log("whitening v10 ready");
