/**
 * Create 2 doctors with profile images uploaded to Cloudinary.
 * Usage: node src/scripts/addDoctorsWithCloudinary.js
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";
import { env } from "../config/env.js";
import { Doctor } from "../models/doctor.model.js";
import {
  checkCloudinaryStatus,
  uploadDoctorImageBuffer,
} from "../services/cloudinary.service.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const imagesDir = path.resolve(
  __dirname,
  "../../../frontend/public/images/doctors",
);

const doctors = [
  {
    slug: "dr-isha-verma",
    name: "Dr. Isha Verma",
    designation: "Consultant Dentist",
    specialty: "Smile Design",
    qualification: "BDS, Certificate in Aesthetic Dentistry",
    yearsExperience: 8,
    initials: "IV",
    imageFile: "doctor-01.jpg",
    sortOrder: 11,
  },
  {
    slug: "dr-aditya-rao",
    name: "Dr. Aditya Rao",
    designation: "Senior Specialist",
    specialty: "Laser Dentistry",
    qualification: "BDS, MDS (Conservative Dentistry)",
    yearsExperience: 13,
    initials: "AR",
    imageFile: "doctor-02.jpg",
    sortOrder: 12,
  },
];

const cloudinary = await checkCloudinaryStatus();
if (!cloudinary.ok) {
  console.error("Cloudinary is not ready:", cloudinary.message);
  process.exit(1);
}
console.log(`Cloudinary OK · cloud=${cloudinary.cloudName}`);

await mongoose.connect(env.MONGODB_URI);

let created = 0;
let skipped = 0;

for (const doctor of doctors) {
  const exists = await Doctor.findOne({ slug: doctor.slug }).lean();
  if (exists) {
    console.log(`SKIP ${doctor.slug} (already exists)`);
    skipped += 1;
    continue;
  }

  const filePath = path.join(imagesDir, doctor.imageFile);
  const buffer = await fs.readFile(filePath);
  const uploaded = await uploadDoctorImageBuffer(buffer, {
    filename: `${doctor.slug}-${doctor.imageFile}`,
  });

  const shortBio = `${doctor.name} provides calm, evidence-led ${doctor.specialty.toLowerCase()} care with clear treatment conversations.`;

  await Doctor.create({
    slug: doctor.slug,
    name: doctor.name,
    designation: doctor.designation,
    specialty: doctor.specialty,
    qualification: doctor.qualification,
    yearsExperience: doctor.yearsExperience,
    initials: doctor.initials,
    experienceLabel: `${doctor.yearsExperience} years`,
    imageSrc: uploaded.url,
    imagePublicId: uploaded.publicId,
    imageWidth: uploaded.width,
    imageHeight: uploaded.height,
    imageAlt: `Portrait of ${doctor.name}`,
    portraitSrc: uploaded.url,
    portraitPublicId: uploaded.publicId,
    shortBio,
    bio: `${shortBio} Patients can expect careful diagnosis, staged planning, and practical aftercare guidance.`,
    philosophy:
      "Clear explanations and paced appointments help every patient feel informed.",
    focusAreas: [doctor.specialty, "Patient education", "Preventive reviews"],
    education: [
      doctor.qualification.split(",")[0].trim(),
      doctor.qualification,
    ],
    clinicalExpertise: [
      doctor.specialty,
      "Comprehensive exams",
      "Treatment planning",
    ],
    certifications: [],
    achievements: [],
    languages: ["English", "Hindi"],
    memberships: [],
    workingDays: [
      "monday",
      "tuesday",
      "wednesday",
      "thursday",
      "friday",
      "saturday",
    ],
    consultationHours: "09:30 – 18:00",
    availabilityNote: "Accepting new consultations.",
    isAvailable: true,
    isFeatured: false,
    showOnHomepage: true,
    sortOrder: doctor.sortOrder,
    isActive: true,
    publishStatus: "published",
    metaTitle: `${doctor.name} · ${doctor.specialty} | DentalCare`,
    metaDescription: shortBio,
    ogImageSrc: uploaded.url,
    ogImagePublicId: uploaded.publicId,
  });

  console.log(`CREATED ${doctor.slug}`);
  console.log(`  Cloudinary: ${uploaded.publicId}`);
  console.log(`  URL: ${uploaded.url}`);
  created += 1;
}

console.log(`Done. Created: ${created}, skipped: ${skipped}`);
await mongoose.disconnect();
