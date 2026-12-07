import sharp from "sharp";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.resolve(
  "C:/Users/Acer/.cursor/projects/d-Vishnu-D-Dental-Clinic/assets",
);
const outDir = path.resolve(__dirname, "../public/images/smile-gallery");

const cases = ["whitening", "aligners", "restorative", "cosmetic"];

fs.mkdirSync(outDir, { recursive: true });

function softenSmile(data, width, height) {
  const x0 = Math.floor(width * 0.32);
  const x1 = Math.floor(width * 0.68);
  const y0 = Math.floor(height * 0.48);
  const y1 = Math.floor(height * 0.68);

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

      // Tooth enamel: bright, low sat, balanced R/G, not strongly red like skin
      const isTooth =
        brightness > 168 &&
        sat < 0.18 &&
        rgDiff < 22 &&
        redBias < 38 &&
        b > 135 &&
        r > 150 &&
        g > 148;

      if (isTooth) {
        data[i] = Math.min(255, Math.round(r * 0.99 + 10));
        data[i + 1] = Math.min(255, Math.round(g * 0.97 + 4));
        data[i + 2] = Math.max(0, Math.round(b * 0.82));
      }
    }
  }

  return data;
}

for (const id of cases) {
  const afterSrc = path.join(assetsDir, `${id}-after.jpg`);
  if (!fs.existsSync(afterSrc)) {
    console.error(`missing ${afterSrc}`);
    continue;
  }

  const afterOut = path.join(outDir, `${id}-after.jpg`);
  const beforeOut = path.join(outDir, `${id}-before.jpg`);

  const prepared = sharp(afterSrc)
    .resize(1400, 1050, { fit: "cover", position: "centre" })
    .removeAlpha();

  await prepared
    .clone()
    .modulate({ brightness: 1.04, saturation: 1.01 })
    .linear(1.05, -6)
    .sharpen({ sigma: 0.5 })
    .jpeg({ quality: 92, mozjpeg: true })
    .toFile(afterOut);

  const { data, info } = await prepared
    .clone()
    .raw()
    .toBuffer({ resolveWithObject: true });

  softenSmile(data, info.width, info.height);

  await sharp(data, {
    raw: {
      width: info.width,
      height: info.height,
      channels: 3,
    },
  })
    .jpeg({ quality: 92, mozjpeg: true })
    .toFile(beforeOut);

  console.log(`updated ${id}`);
}
