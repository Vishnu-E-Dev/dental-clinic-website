import sharp from "sharp";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.resolve(
  "C:/Users/Acer/.cursor/projects/d-Vishnu-D-Dental-Clinic/assets",
);
const outDir = path.resolve(__dirname, "../public/images/smile-gallery");

fs.mkdirSync(outDir, { recursive: true });

function isLikelyTooth(r, g, b) {
  const brightness = (r + g + b) / 3;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const sat = max === 0 ? 0 : (max - min) / max;
  return (
    brightness > 148 &&
    sat < 0.24 &&
    Math.abs(r - g) < 26 &&
    r - b < 42 &&
    b > 110 &&
    r > 135 &&
    g > 130
  );
}

function ivoryStain(data, width, height, strength = 1) {
  const x0 = Math.floor(width * 0.33);
  const x1 = Math.floor(width * 0.67);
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
      const depth = 1 - Math.min(1, Math.max(0, (brightness - 140) / 105));
      const mix = (0.34 + depth * 0.3) * strength;

      const creamR = 224 - depth * 16;
      const creamG = 194 - depth * 26;
      const creamB = 146 - depth * 38;

      let nr = r * (1 - mix) + creamR * mix;
      let ng = g * (1 - mix) + creamG * mix;
      let nb = b * (1 - mix) + creamB * mix;

      const m = 0.92 - depth * 0.07;
      const lum = brightness / 255;
      nr *= m + (1 - m) * lum;
      ng *= m + (1 - m) * lum;
      nb *= m - 0.05 + (1 - (m - 0.05)) * lum;

      data[i] = Math.max(0, Math.min(255, Math.round(nr)));
      data[i + 1] = Math.max(0, Math.min(255, Math.round(ng)));
      data[i + 2] = Math.max(0, Math.min(255, Math.round(nb)));
    }
  }
}

async function makePair({ id, afterSrcName, stainStrength = 0.9 }) {
  const afterSrc = path.join(assetsDir, afterSrcName);
  if (!fs.existsSync(afterSrc)) {
    console.error("missing", afterSrc);
    return;
  }

  const afterOut = path.join(outDir, `${id}-after-v10.jpg`);
  const beforeOut = path.join(outDir, `${id}-before-v10.jpg`);

  const prepared = sharp(afterSrc)
    .resize(1400, 1050, { fit: "cover", position: "centre" })
    .removeAlpha();

  await prepared
    .clone()
    .sharpen({ sigma: 0.28 })
    .jpeg({ quality: 96, mozjpeg: true })
    .toFile(afterOut);

  const { data, info } = await prepared
    .clone()
    .raw()
    .toBuffer({ resolveWithObject: true });

  ivoryStain(data, info.width, info.height, stainStrength);

  await sharp(data, {
    raw: { width: info.width, height: info.height, channels: 3 },
  })
    .jpeg({ quality: 96, mozjpeg: true })
    .toFile(beforeOut);

  console.log(`ready ${id}`);
}

await makePair({
  id: "whitening",
  afterSrcName: "whitening-after-ultra.jpg",
  stainStrength: 1,
});

await makePair({
  id: "restorative",
  afterSrcName: "restorative-after-ultra.jpg",
  stainStrength: 0.85,
});

await makePair({
  id: "cosmetic",
  afterSrcName: "cosmetic-after-ultra.jpg",
  stainStrength: 0.8,
});
