import "dotenv/config";
import path from "node:path";
import { hash } from "bcryptjs";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@prisma/client";
import { doctors } from "../src/data/doctors";
import { treatments } from "../src/data/treatments";
import { blogPosts } from "../src/data/blogs";
import { testimonials } from "../src/data/testimonials";
import { smileGalleryCases } from "../src/data/smile-gallery";
import { brandConfig } from "../src/config/brand";

const url = process.env.DATABASE_URL || "file:./prisma/dev.db";
const filePath = url.startsWith("file:") ? url.replace(/^file:/, "") : url;
const resolved = path.isAbsolute(filePath)
  ? filePath
  : path.join(process.cwd(), filePath);
const adapter = new PrismaBetterSqlite3({ url: resolved });
const db = new PrismaClient({ adapter });

async function main() {
  const email =
    process.env.ADMIN_BOOTSTRAP_EMAIL || "admin@dentalcareclinic.example";
  const password = process.env.ADMIN_BOOTSTRAP_PASSWORD || "Admin@12345";
  const name = process.env.ADMIN_BOOTSTRAP_NAME || "Clinic Admin";

  const passwordHash = await hash(password, 12);

  const admin = await db.adminUser.upsert({
    where: { email },
    update: {
      name,
      passwordHash,
      role: "SUPER_ADMIN",
      isActive: true,
    },
    create: {
      email,
      name,
      passwordHash,
      role: "SUPER_ADMIN",
      isActive: true,
    },
  });

  await db.clinicSettings.upsert({
    where: { id: "clinic-settings" },
    update: {
      clinicName: brandConfig.name,
      shortName: brandConfig.shortName,
      tagline: brandConfig.tagline,
      description: brandConfig.description,
      phoneDisplay: brandConfig.contact.phoneDisplay,
      phoneHref: brandConfig.contact.phoneHref,
      whatsappDisplay: brandConfig.contact.whatsappDisplay,
      whatsappHref: brandConfig.contact.whatsappHref,
      emailDisplay: brandConfig.contact.emailDisplay,
      emailHref: brandConfig.contact.emailHref,
      addressLine1: brandConfig.contact.addressLine1,
      addressLine2: brandConfig.contact.addressLine2,
      mapsHref: brandConfig.contact.mapsHref,
      hoursDisplay: brandConfig.hours.display,
      hoursNote: brandConfig.hours.note,
      socialJson: JSON.stringify(brandConfig.social),
    },
    create: {
      id: "clinic-settings",
      clinicName: brandConfig.name,
      shortName: brandConfig.shortName,
      tagline: brandConfig.tagline,
      description: brandConfig.description,
      phoneDisplay: brandConfig.contact.phoneDisplay,
      phoneHref: brandConfig.contact.phoneHref,
      whatsappDisplay: brandConfig.contact.whatsappDisplay,
      whatsappHref: brandConfig.contact.whatsappHref,
      emailDisplay: brandConfig.contact.emailDisplay,
      emailHref: brandConfig.contact.emailHref,
      addressLine1: brandConfig.contact.addressLine1,
      addressLine2: brandConfig.contact.addressLine2,
      mapsHref: brandConfig.contact.mapsHref,
      hoursDisplay: brandConfig.hours.display,
      hoursNote: brandConfig.hours.note,
      socialJson: JSON.stringify(brandConfig.social),
    },
  });

  for (const [index, doctor] of doctors.entries()) {
    await db.doctor.upsert({
      where: { slug: doctor.slug },
      update: {
        name: doctor.name,
        qualification: doctor.qualification,
        specialty: doctor.specialty,
        experienceLabel: doctor.experienceLabel,
        yearsExperience: doctor.yearsExperience,
        initials: doctor.initials,
        imageSrc: doctor.imageSrc,
        imageAlt: doctor.imageAlt,
        portraitSrc: doctor.portraitSrc ?? null,
        bio: doctor.bio,
        focusAreas: JSON.stringify(doctor.focusAreas),
        education: JSON.stringify(doctor.education),
        clinicalExpertise: JSON.stringify(doctor.clinicalExpertise),
        languages: JSON.stringify(doctor.languages),
        philosophy: doctor.philosophy,
        isFeatured: Boolean(doctor.featured),
        isAvailable: true,
        isActive: true,
        sortOrder: index,
      },
      create: {
        slug: doctor.slug,
        name: doctor.name,
        qualification: doctor.qualification,
        specialty: doctor.specialty,
        experienceLabel: doctor.experienceLabel,
        yearsExperience: doctor.yearsExperience,
        initials: doctor.initials,
        imageSrc: doctor.imageSrc,
        imageAlt: doctor.imageAlt,
        portraitSrc: doctor.portraitSrc ?? null,
        bio: doctor.bio,
        focusAreas: JSON.stringify(doctor.focusAreas),
        education: JSON.stringify(doctor.education),
        clinicalExpertise: JSON.stringify(doctor.clinicalExpertise),
        languages: JSON.stringify(doctor.languages),
        philosophy: doctor.philosophy,
        isFeatured: Boolean(doctor.featured),
        isAvailable: true,
        isActive: true,
        sortOrder: index,
      },
    });
  }

  for (const [index, treatment] of treatments.entries()) {
    await db.treatment.upsert({
      where: { slug: treatment.slug },
      update: {
        name: treatment.name,
        shortDescription: treatment.shortDescription,
        status: "PUBLISHED",
        isActive: true,
        sortOrder: index,
      },
      create: {
        slug: treatment.slug,
        name: treatment.name,
        shortDescription: treatment.shortDescription,
        overview: treatment.shortDescription,
        status: "PUBLISHED",
        isActive: true,
        sortOrder: index,
      },
    });
  }

  for (const post of blogPosts) {
    await db.blogPost.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        excerpt: post.excerpt,
        category: post.category,
        dateLabel: post.dateLabel,
        publishedAt: new Date(post.publishedAt),
        readingTimeMinutes: post.readingTimeMinutes,
        imageSrc: post.imageSrc,
        imageAlt: post.imageAlt,
        heroImageSrc: post.heroImageSrc ?? null,
        authorJson: JSON.stringify(post.author),
        reviewerJson: JSON.stringify(post.reviewer),
        contentJson: JSON.stringify(post.content),
        tagsJson: JSON.stringify(post.tags),
        relatedTreatmentSlugs: JSON.stringify(post.relatedTreatmentSlugs),
        isFeatured: Boolean(post.featured),
        isTrending: Boolean(post.trending),
        status: "PUBLISHED",
      },
      create: {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        category: post.category,
        dateLabel: post.dateLabel,
        publishedAt: new Date(post.publishedAt),
        readingTimeMinutes: post.readingTimeMinutes,
        imageSrc: post.imageSrc,
        imageAlt: post.imageAlt,
        heroImageSrc: post.heroImageSrc ?? null,
        authorJson: JSON.stringify(post.author),
        reviewerJson: JSON.stringify(post.reviewer),
        contentJson: JSON.stringify(post.content),
        tagsJson: JSON.stringify(post.tags),
        relatedTreatmentSlugs: JSON.stringify(post.relatedTreatmentSlugs),
        isFeatured: Boolean(post.featured),
        isTrending: Boolean(post.trending),
        status: "PUBLISHED",
      },
    });
  }

  for (const [index, item] of testimonials.entries()) {
    await db.testimonial.upsert({
      where: { id: item.id },
      update: {
        quote: item.quote,
        name: item.name,
        treatment: item.treatment,
        rating: item.rating,
        imageSrc: item.imageSrc ?? null,
        status: "PUBLISHED",
        isActive: true,
        sortOrder: index,
      },
      create: {
        id: item.id,
        quote: item.quote,
        name: item.name,
        treatment: item.treatment,
        rating: item.rating,
        imageSrc: item.imageSrc ?? null,
        status: "PUBLISHED",
        isActive: true,
        sortOrder: index,
      },
    });
  }

  for (const [index, item] of smileGalleryCases.entries()) {
    await db.galleryItem.upsert({
      where: { id: item.id },
      update: {
        title: item.title,
        category: item.category,
        description: item.description,
        beforeSrc: item.beforeSrc,
        afterSrc: item.afterSrc,
        patientLabel: item.patientLabel,
        treatmentFocus: item.treatmentFocus,
        isFeatured: Boolean(item.featured),
        status: "PUBLISHED",
        sortOrder: index,
      },
      create: {
        id: item.id,
        title: item.title,
        category: item.category,
        description: item.description,
        beforeSrc: item.beforeSrc,
        afterSrc: item.afterSrc,
        patientLabel: item.patientLabel,
        treatmentFocus: item.treatmentFocus,
        isFeatured: Boolean(item.featured),
        status: "PUBLISHED",
        sortOrder: index,
      },
    });
  }

  await db.websiteContent.upsert({
    where: { pageKey: "home-hero" },
    update: {
      title: "Home hero",
      contentJson: JSON.stringify({
        eyebrow: brandConfig.tagline,
        headline: brandConfig.name,
        supporting: brandConfig.introduction,
      }),
    },
    create: {
      pageKey: "home-hero",
      title: "Home hero",
      contentJson: JSON.stringify({
        eyebrow: brandConfig.tagline,
        headline: brandConfig.name,
        supporting: brandConfig.introduction,
      }),
    },
  });

  // Sample patients + appointments so analytics are database-backed (not hardcoded UI)
  const existingPatients = await db.patient.count();
  if (existingPatients === 0) {
    const doctorRows = await db.doctor.findMany({ take: 4 });
    const treatmentRows = await db.treatment.findMany({ take: 4 });

    const samplePatients = [
      {
        fullName: "Ananya Krishnan",
        email: "ananya.k@example.com",
        phone: "+91 98001 11001",
      },
      {
        fullName: "Rohan Deshpande",
        email: "rohan.d@example.com",
        phone: "+91 98001 11002",
      },
      {
        fullName: "Meera Joseph",
        email: "meera.j@example.com",
        phone: "+91 98001 11003",
      },
      {
        fullName: "Vikram Nair",
        email: "vikram.n@example.com",
        phone: "+91 98001 11004",
      },
      {
        fullName: "Sana Qureshi",
        email: "sana.q@example.com",
        phone: "+91 98001 11005",
      },
    ];

    const createdPatients = [];
    for (const patient of samplePatients) {
      createdPatients.push(
        await db.patient.create({
          data: patient,
        }),
      );
    }

    const now = new Date();
    const day = (offset: number, hour = 10) => {
      const d = new Date(now);
      d.setDate(d.getDate() + offset);
      d.setHours(hour, 0, 0, 0);
      return d;
    };

    const statuses = [
      "PENDING",
      "APPROVED",
      "PENDING",
      "COMPLETED",
      "RESCHEDULED",
      "APPROVED",
      "REJECTED",
      "PENDING",
    ] as const;

    for (let i = 0; i < 8; i += 1) {
      const patient = createdPatients[i % createdPatients.length];
      const doctor = doctorRows[i % doctorRows.length];
      const treatment = treatmentRows[i % treatmentRows.length];
      const preferredDate = day(i - 2, 10 + (i % 5));

      await db.appointment.create({
        data: {
          patientId: patient.id,
          doctorId: doctor?.id,
          treatmentId: treatment?.id,
          preferredDate,
          scheduledAt: statuses[i] === "APPROVED" || statuses[i] === "COMPLETED"
            ? preferredDate
            : null,
          status: statuses[i],
          notes: "Seeded appointment from clinic bootstrap.",
          source: "seed",
        },
      });
    }
  }

  // Enquiries are managed in MongoDB via the Express enquiry module — do not seed dummy inbox rows.

  await db.notification.create({
    data: {
      adminId: admin.id,
      title: "Admin console ready",
      message: "Database seeded. Manage appointments, patients, and content from the dashboard.",
      type: "success",
      href: "/admin",
    },
  });

  await db.activityLog.create({
    data: {
      adminId: admin.id,
      action: "seed",
      entityType: "system",
      summary: "Bootstrap seed completed",
    },
  });

  console.log("Seed complete");
  console.log(`Admin login: ${email} / ${password}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
