import mongoose from "mongoose";
import { env } from "./env.js";
import { logger } from "../utils/logger.js";

let isConnected = false;

export async function connectDatabase() {
  if (isConnected && mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  mongoose.set("strictQuery", true);

  const uri = env.MONGODB_URI;
  const scheme = uri.startsWith("mongodb+srv")
    ? "mongodb+srv"
    : uri.startsWith("mongodb://")
      ? "mongodb"
      : "unknown";
  let dbName = "unknown";
  try {
    const parsed = new URL(uri.replace(/^mongodb(\+srv)?:\/\//, "https://"));
    dbName = parsed.pathname.replace(/^\//, "").split("?")[0] || "none";
  } catch {
    dbName = "parse_error";
  }

  try {
    await mongoose.connect(uri, {
      maxPoolSize: 10,
      minPoolSize: 0,
      serverSelectionTimeoutMS: 15_000,
    });
    isConnected = true;
    logger.info("MongoDB connected", { scheme, dbName });
    return mongoose.connection;
  } catch (error) {
    logger.error("MongoDB connection failed", { error: error.message });
    throw error;
  }
}

export async function disconnectDatabase() {
  if (!isConnected) return;
  await mongoose.disconnect();
  isConnected = false;
  logger.info("MongoDB disconnected");
}