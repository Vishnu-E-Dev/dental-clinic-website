import sharp from "sharp";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.resolve(
  "C:/Users/Acer/.cursor/projects/d-Vishnu-D-Dental-Clinic/assets",
);
const outDir = path.resolve(__dirname, "../public/images/smile-gallery");

const beforeSrc = path.join(assetsDir, "aligners-before-ref.jpg");
const afterSrc = path.join(assetsDir, "aligners-after-ref.jpg");
const beforeOut = path.join(outDir, "aligners-before-v3.jpg");
const afterOut = path.join(outDir, "aligners-after-v3.jpg");

fs.mkdirSync(outDir, { recursive: true });

function isLikelyTooth(r, g, b) {
  const brightness = (r + g + b) / 3;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const sat = max === 0 ? 0 : (max - min) / max;
  return (
    brightness > 145 &&
    sat < 0.24 &&
    Math.abs(r - g) < 26 &&
    r - b < 42 &&
    b > 110 &&
    r > 135 &&
    g > 130
  );
}

function softIvoryStain(data, width, height) {
  const x0 = Math.floor(width * 0.32);
  const x1 = Math.floor(width * 0.68);
  const y0 = Math.floor(height * 0.5);
  const y1 = Math.floor(height * 0.72);

  for (let y = y0; y < y1; y += 1) {
    for (let x = x0; x < x1; x += 1) {
      const i = (y * width + x) * 3;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      if (!isLikelyTooth(r, g, b)) continue;

      const brightness = (r + g + b) / 3;
      const depth = 1 - Math.min(1, Math.max(0, (brightness - 140) / 100));
      const mix = 0.28 + depth * 0.22;

      const creamR = 224 - depth * 14;
      const creamG = 196 - depth * 20;
      const creamB = 150 - depth * 30;

      data[i] = Math.round(r * (1 - mix) + creamR * mix);
      data[i + 1] = Math.round(g * (1 - mix) + creamG * mix);
      data[i + 2] = Math.round(b * (1 - mix) + creamB * mix);
    }
  }
}

function softWhiten(data, width, height) {
  const x0 = Math.floor(width * 0.32);
  const x1 = Math.floor(width * 0.68);
  const y0 = Math.floor(height * 0.5);
  const y1 = Math.floor(height * 0.72);

  for (let y = y0; y < y1; y += 1) {
    for (let x = x0; x < x1; x += 1) {
      const i = (y * width + x) * 3;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      if (!isLikelyTooth(r, g, b)) continue;

      // Lift toward clean white while keeping enamel texture
      data[i] = Math.min(255, Math.round(r * 0.9 + 28));
      data[i + 1] = Math.min(255, Math.round(g * 0.9 + 28));
      data[i + 2] = Math.min(255, Math.round(b * 0.92 + 30));
    }
  }
}

async function process(src, out, mode) {
  const base = sharp(src)
    .resize(1400, 1050, { fit: "cover", position: "centre" })
    .removeAlpha();

  const { data, info } = await base.raw().toBuffer({ resolveWithObject: true });

  if (mode === "before") softIvoryStain(data, info.width, info.height);
  if (mode === "after") softWhiten(data, info.width, info.height);

  let pipeline = sharp(data, {
    raw: { width: info.width, height: info.height, channels: 3 },
  });

  if (mode === "after") {
    pipeline = pipeline.modulate({ brightness: 1.02, saturation: 1.01 });
  }

  await pipeline.jpeg({ quality: 95, mozjpeg: true }).toFile(out);
}

await process(beforeSrc, beforeOut, "before");
await process(afterSrc, afterOut, "after");

console.log("aligners v3 pair ready");
