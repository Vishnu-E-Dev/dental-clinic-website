import mongoose from "mongoose";
import { env } from "../config/env.js";
import { Doctor } from "../models/doctor.model.js";

const doctors = [
  {
    slug: "dr-anika-sharma",
    name: "Dr. Anika Sharma",
    designation: "Senior Consultant",
    specialty: "Cosmetic Dentistry",
    qualification: "BDS, MDS (Prosthodontics)",
    yearsExperience: 12,
    initials: "AS",
    imageFile: "doctor-01.jpg",
  },
  {
    slug: "dr-rohan-mehta",
    name: "Dr. Rohan Mehta",
    designation: "Consultant Dentist",
    specialty: "Dental Implants",
    qualification: "BDS, MDS (Oral Implantology)",
    yearsExperience: 14,
    initials: "RM",
    imageFile: "doctor-02.jpg",
  },
  {
    slug: "dr-sneha-nair",
    name: "Dr. Sneha Nair",
    designation: "Specialist",
    specialty: "Pediatric Dentistry",
    qualification: "BDS, Diploma in Pediatric Dentistry",
    yearsExperience: 9,
    initials: "SN",
    imageFile: "doctor-03.jpg",
  },
  {
    slug: "dr-arjun-iyer",
    name: "Dr. Arjun Iyer",
    designation: "Senior Consultant",
    specialty: "Orthodontics",
    qualification: "BDS, MDS (Orthodontics)",
    yearsExperience: 11,
    initials: "AI",
    imageFile: "doctor-04.jpg",
  },
  {
    slug: "dr-meera-joshi",
    name: "Dr. Meera Joshi",
    designation: "Consultant Dentist",
    specialty: "Periodontics",
    qualification: "BDS, MDS (Periodontology)",
    yearsExperience: 10,
    initials: "MJ",
    imageFile: "doctor-05.jpg",
  },
  {
    slug: "dr-vikram-desai",
    name: "Dr. Vikram Desai",
    designation: "Specialist",
    specialty: "Oral Surgery",
    qualification: "BDS, MDS (Oral & Maxillofacial Surgery)",
    yearsExperience: 15,
    initials: "VD",
    imageFile: "doctor-06.jpg",
  },
  {
    slug: "dr-priya-menon",
    name: "Dr. Priya Menon",
    designation: "Associate Dentist",
    specialty: "Preventive Care",
    qualification: "BDS",
    yearsExperience: 7,
    initials: "PM",
    imageFile: "doctor-07.jpg",
  },
  {
    slug: "dr-karan-malhotra",
    name: "Dr. Karan Malhotra",
    designation: "Senior Consultant",
    specialty: "Endodontics",
    qualification: "BDS, MDS (Conservative Dentistry & Endodontics)",
    yearsExperience: 13,
    initials: "KM",
    imageFile: "doctor-08.jpg",
  },
  {
    slug: "dr-divya-rao",
    name: "Dr. Divya Rao",
    designation: "Consultant Dentist",
    specialty: "General Dentistry",
    qualification: "BDS, FICD",
    yearsExperience: 8,
    initials: "DR",
    imageFile: "doctor-09.jpg",
  },
  {
    slug: "dr-nikhil-joshi",
    name: "Dr. Nikhil Joshi",
    designation: "Specialist",
    specialty: "Restorative Dentistry",
    qualification: "BDS, MDS (Conservative Dentistry)",
    yearsExperience: 10,
    initials: "NJ",
    imageFile: "doctor-10.jpg",
  },
];

await mongoose.connect(env.MONGODB_URI);

let created = 0;
let skipped = 0;

for (let i = 0; i < doctors.length; i += 1) {
  const doctor = doctors[i];
  const exists = await Doctor.findOne({ slug: doctor.slug }).lean();
  if (exists) {
    console.log(`SKIP ${doctor.slug}`);
    skipped += 1;
    continue;
  }

  const imageSrc = `/images/doctors/${doctor.imageFile}`;
  const shortBio = `${doctor.name} provides calm, evidence-led dental care with clear treatment conversations.`;

  await Doctor.create({
    slug: doctor.slug,
    name: doctor.name,
    designation: doctor.designation,
    specialty: doctor.specialty,
    qualification: doctor.qualification,
    yearsExperience: doctor.yearsExperience,
    initials: doctor.initials,
    experienceLabel: `${doctor.yearsExperience} years`,
    imageSrc,
    imagePublicId: "",
    imageAlt: `Portrait of ${doctor.name}`,
    portraitSrc: imageSrc,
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
    isFeatured: i < 3,
    showOnHomepage: i < 4,
    sortOrder: i + 1,
    isActive: true,
    publishStatus: "published",
    metaTitle: `${doctor.name} · ${doctor.specialty} | DentalCare`,
    metaDescription: shortBio,
    ogImageSrc: imageSrc,
  });

  console.log(`CREATED ${doctor.slug} ← ${doctor.imageFile}`);
  created += 1;
}

console.log(`Done. Created: ${created}, skipped: ${skipped}`);
await mongoose.disconnect();
