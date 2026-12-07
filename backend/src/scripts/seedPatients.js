import { connectDatabase, disconnectDatabase } from "../config/database.js";
import { Patient } from "../models/patient.model.js";
import * as patientService from "../services/patient.service.js";
import { logger } from "../utils/logger.js";

const SEED_PATIENTS = [
  {
    fullName: "Ananya Krishnan",
    phoneCountryCode: "+91",
    phone: "9876501234",
    email: "ananya.krishnan@example.com",
    patientType: "new",
    administrativeNotes: "Prefers morning appointments.",
  },
  {
    fullName: "Rohan Mehta",
    phoneCountryCode: "+91",
    phone: "9123409876",
    email: "rohan.mehta@example.com",
    patientType: "existing",
    administrativeNotes: "Returning patient for hygiene visits.",
  },
  {
    fullName: "Sana Qureshi",
    phoneCountryCode: "+91",
    phone: "9988776655",
    email: "sana.qureshi@example.com",
    patientType: "new",
    administrativeNotes: "",
  },
  {
    fullName: "Vikram Iyer",
    phoneCountryCode: "+91",
    phone: "9012345678",
    email: "vikram.iyer@example.com",
    patientType: "existing",
    administrativeNotes: "Sensitive to cold — note for chairside team.",
  },
  {
    fullName: "Diya Sharma",
    phoneCountryCode: "+91",
    phone: "9898989898",
    email: "diya.sharma@example.com",
    patientType: "new",
    administrativeNotes: "Parent booking contact on file.",
  },
];

async function main() {
  await connectDatabase();
  const created = [];
  const skipped = [];

  for (const input of SEED_PATIENTS) {
    const existing = await Patient.findOne({
      $or: [
        { email: input.email.toLowerCase() },
        { phoneCountryCode: input.phoneCountryCode, phone: input.phone },
      ],
    }).lean();
    if (existing) {
      skipped.push(existing.patientId);
      continue;
    }
    const patient = await patientService.createPatient(input);
    created.push(patient.patientId);
  }

  logger.info("Patient seed complete", { created, skipped });
  await disconnectDatabase();
}

main().catch(async (error) => {
  logger.error("Patient seed failed", { message: error.message });
  await disconnectDatabase();
  process.exit(1);
});