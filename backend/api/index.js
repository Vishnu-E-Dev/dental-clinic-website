/**
 * Vercel serverless entry — wraps the Express app for @vercel/node.
 * Local: `npm run start` still uses src/server.js.
 */
import { connectDatabase } from "../src/config/database.js";
import { createApp } from "../src/app.js";
import "../src/config/cloudinary.js";

const app = createApp();

let ready;
async function ensureReady() {
  if (!ready) {
    ready = connectDatabase();
  }
  await ready;
}

export default async function handler(req, res) {
  await ensureReady();
  return app(req, res);
}