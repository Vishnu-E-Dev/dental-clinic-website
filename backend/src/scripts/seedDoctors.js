import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";
import { env } from "../config/env.js";
import { seedDoctorFromStatic } from "../services/doctor.service.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dryRun = process.argv.includes("--dry-run");
const dataPath = path.join(__dirname, "seed-doctors-data.json");

async function main() {
  const doctors = JSON.parse(fs.readFileSync(dataPath, "utf8"));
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