import mongoose from "mongoose";
import { doctors } from "../../../frontend/src/data/doctors";
import { env } from "../config/env.js";
import { seedDoctorFromStatic } from "../services/doctor.service.js";

const dryRun = process.argv.includes("--dry-run");

async function main() {
  console.log(`Found ${doctors.length} static doctors`);
  if (dryRun) {
    doctors.forEach((d, i) => console.log(`  [${i + 1}] ${d.slug} — ${d.name}`));
    console.log("Dry run complete. No writes.");
    return;
  }

  await mongoose.connect(env.MONGODB_URI);
  let created = 0;
  let skipped = 0;
  for (let i = 0; i < doctors.length; i += 1) {
    const result = await seedDoctorFromStatic(doctors[i], i);
    if (result.skipped) skipped += 1;
    else created += 1;
  }
  console.log(`Seed complete. Created: ${created}, skipped: ${skipped}`);
  await mongoose.disconnect();
}

main().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect().catch(() => undefined);
  process.exit(1);
});