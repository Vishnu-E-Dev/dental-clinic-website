import mongoose from "mongoose";
import { env } from "../config/env.js";
import { Doctor } from "../models/doctor.model.js";

await mongoose.connect(env.MONGODB_URI);
const before = await Doctor.find({}).select("slug name").lean();
console.log("BEFORE", before.length, before.map((d) => d.slug).join(", "));

const result = await Doctor.deleteMany({
  $or: [
    { slug: { $regex: /^demo-/i } },
    { name: { $regex: /Demonstration/i } },
    { experienceLabel: { $regex: /Demonstration/i } },
  ],
});
console.log("DELETED", result.deletedCount);

const after = await Doctor.countDocuments();
console.log("REMAINING", after);
await mongoose.disconnect();
