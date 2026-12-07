import sharp from "sharp";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.resolve(
  "C:/Users/Acer/.cursor/projects/d-Vishnu-D-Dental-Clinic/assets",
);
const outDir = path.resolve(__dirname, "../public/images/smile-gallery");

const afterSrc = path.join(assetsDir, "whitening-after-new.jpg");
const afterOut = path.join(outDir, "whitening-after.jpg");
const beforeOut = path.join(outDir, "whitening-before.jpg");

fs.mkdirSync(outDir, { recursive: true });

function stainTeethNatural(data, width, height) {
  const x0 = Math.floor(width * 0.3);
  const x1 = Math.floor(width * 0.7);
  const y0 = Math.floor(height * 0.46);
  const y1 = Math.floor(height * 0.72);

  // Soft warm enamel stain color (like reference before)
  const stainR = 214;
  const stainG = 176;
  const stainB = 108;

  for (let y = y0; y < y1; y += 1) {
    for (let x = x0; x < x1; x += 1) {
      const i = (y * width + x) * 3;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const brightness = (r + g + b) / 3;
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const sat = max === 0 ? 0 : (max - min) / max;
      const rgDiff = Math.abs(r - g);
      const redBias = r - b;

      const isTooth =
        brightness > 150 &&
        sat < 0.24 &&
        rgDiff < 26 &&
        redBias < 44 &&
        b > 115 &&
        r > 140 &&
        g > 135;

      if (isTooth) {
        // Stronger blend on brighter enamel, keep texture via luminance mix
        const t = Math.min(0.72, 0.42 + (brightness - 150) / 220);
        const lum = brightness / 255;
        data[i] = Math.round(r * (1 - t) + stainR * t * (0.75 + lum * 0.35));
        data[i + 1] = Math.round(g * (1 - t) + stainG * t * (0.75 + lum * 0.35));
        data[i + 2] = Math.round(b * (1 - t) + stainB * t * (0.7 + lum * 0.25));
      }
    }
  }

  return data;
}

const prepared = sharp(afterSrc)
  .resize(1400, 1050, { fit: "cover", position: "centre" })
  .removeAlpha();

await prepared
  .clone()
  .modulate({ brightness: 1.03, saturation: 1.02 })
  .linear(1.04, -4)
  .sharpen({ sigma: 0.45 })
  .jpeg({ quality: 93, mozjpeg: true })
  .toFile(afterOut);

const { data, info } = await prepared
  .clone()
  .raw()
  .toBuffer({ resolveWithObject: true });

stainTeethNatural(data, info.width, info.height);

await sharp(data, {
  raw: {
    width: info.width,
    height: info.height,
    channels: 3,
  },
})
  .jpeg({ quality: 93, mozjpeg: true })
  .toFile(beforeOut);

fs.copyFileSync(afterOut, path.join(assetsDir, "whitening-after.jpg"));
fs.copyFileSync(beforeOut, path.join(assetsDir, "whitening-before.jpg"));

console.log("whitening pair ready");
