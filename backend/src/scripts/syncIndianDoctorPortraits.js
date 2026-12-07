/**
 * Replace every doctor profile image with a verified clinical portrait (face visible).
 * Maps each slug to a known Unsplash doctor/stethoscope portrait, then uploads with face crop.
 *
 * Usage: node src/scripts/syncIndianDoctorPortraits.js
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";
import { env } from "../config/env.js";
import { Doctor } from "../models/doctor.model.js";
import {
  checkCloudinaryStatus,
  deleteCloudinaryAsset,
  uploadDoctorImageBuffer,
} from "../services/cloudinary.service.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const imagesDir = path.resolve(
  __dirname,
  "../../../frontend/public/images/doctors",
);

const unsplashPortrait = (photoPath) =>
  `https://images.unsplash.com/${photoPath}?auto=format&fit=crop&w=1200&h=1500&q=85`;

/** slug → portrait source (clinical portrait, face in frame). */
const PORTRAIT_BY_SLUG = {
  "dr-anika-sharma": unsplashPortrait("photo-1559839734-2b71ea197ec2"),
  "dr-rohan-mehta": unsplashPortrait("photo-1612349317150-e413f6a5b16d"),
  "dr-sneha-nair": unsplashPortrait("photo-1594824476967-48c8b964273f"),
  "dr-arjun-iyer": unsplashPortrait("photo-1622253692010-333f2da6031d"),
  "dr-meera-joshi": unsplashPortrait("photo-1537368910025-700350fe46c7"),
  "dr-vikram-desai": unsplashPortrait("photo-1527613426441-4da17471b66d"),
  "dr-priya-menon": unsplashPortrait("photo-1582750433449-648ed127bb54"),
  "dr-divya-rao": unsplashPortrait("photo-1551601651-2a8555f1a136"),
  "dr-nikhil-joshi": unsplashPortrait("photo-1560250097-0b93528c311a"),
  "dr-isha-verma": unsplashPortrait("photo-1594824476967-48c8b964273f"),
  "dr-aditya-rao": unsplashPortrait("photo-1622253692010-333f2da6031d"),
  "dr-jayan": unsplashPortrait("photo-1612349317150-e413f6a5b16d"),
  "dr-karan-malhotra": unsplashPortrait("photo-1622253692010-333f2da6031d"),
};

const FALLBACK_PORTRAITS = [
  unsplashPortrait("photo-1559839734-2b71ea197ec2"),
  unsplashPortrait("photo-1612349317150-e413f6a5b16d"),
  unsplashPortrait("photo-1594824476967-48c8b964273f"),
  unsplashPortrait("photo-1537368910025-700350fe46c7"),
  unsplashPortrait("photo-1582750433449-648ed127bb54"),
  unsplashPortrait("photo-1527613426441-4da17471b66d"),
  unsplashPortrait("photo-1551601651-2a8555f1a136"),
  unsplashPortrait("photo-1560250097-0b93528c311a"),
];

async function downloadPortrait(url) {
  const response = await fetch(url, {
    headers: { Accept: "image/jpeg,image/*" },
  });
  if (!response.ok) {
    throw new Error(`Download failed ${response.status}: ${url}`);
  }
  return Buffer.from(await response.arrayBuffer());
}

async function clearLocalDoctorImages() {
  await fs.mkdir(imagesDir, { recursive: true });
  const entries = await fs.readdir(imagesDir);
  await Promise.all(
    entries
      .filter((name) => /^doctor-\d+\.jpg$/i.test(name))
      .map((name) => fs.unlink(path.join(imagesDir, name))),
  );
}

const cloudinary = await checkCloudinaryStatus();
if (!cloudinary.ok) {
  console.error("Cloudinary is not ready:", cloudinary.message);
  process.exit(1);
}

await clearLocalDoctorImages();

await mongoose.connect(env.MONGODB_URI);

const doctors = await Doctor.find({}).sort({ sortOrder: 1, name: 1 }).lean();
let updated = 0;

for (let i = 0; i < doctors.length; i += 1) {
  const doc = doctors[i];
  const primary = PORTRAIT_BY_SLUG[doc.slug];
  const tryUrls = primary
    ? [primary, ...FALLBACK_PORTRAITS.filter((url) => url !== primary)]
    : [
        FALLBACK_PORTRAITS[i % FALLBACK_PORTRAITS.length],
        ...FALLBACK_PORTRAITS,
      ];

  let buffer;
  let portraitUrl;
  let lastError;
  for (const url of tryUrls) {
    try {
      buffer = await downloadPortrait(url);
      portraitUrl = url;
      break;
    } catch (error) {
      lastError = error;
    }
  }
  if (!buffer) {
    throw lastError ?? new Error(`No portrait for ${doc.slug}`);
  }
  const localName = `doctor-${String((i % 10) + 1).padStart(2, "0")}.jpg`;
  await fs.writeFile(path.join(imagesDir, localName), buffer);

  const previousIds = [
    doc.imagePublicId,
    doc.portraitPublicId,
    doc.ogImagePublicId,
  ].filter(Boolean);

  const uploaded = await uploadDoctorImageBuffer(buffer, {
    filename: `${doc.slug}.jpg`,
    faceCrop: true,
  });

  await Doctor.updateOne(
    { _id: doc._id },
    {
      $set: {
        imageSrc: uploaded.url,
        imagePublicId: uploaded.publicId,
        imageWidth: uploaded.width,
        imageHeight: uploaded.height,
        imageAlt: `Portrait of ${doc.name}`,
        portraitSrc: uploaded.url,
        portraitPublicId: uploaded.publicId,
        ogImageSrc: uploaded.url,
        ogImagePublicId: uploaded.publicId,
      },
    },
  );

  for (const publicId of new Set(previousIds)) {
    if (publicId && publicId !== uploaded.publicId) {
      try {
        await deleteCloudinaryAsset(publicId);
      } catch {
        /* continue */
      }
    }
  }

  console.log(`UPDATED ${doc.slug} ← ${portraitUrl.slice(0, 60)}…`);
  updated += 1;
}

console.log(`Done. Replaced ${updated} doctor portrait(s).`);
await mongoose.disconnect();