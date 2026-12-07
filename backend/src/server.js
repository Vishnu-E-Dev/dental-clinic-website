import { connectDatabase, disconnectDatabase } from "./config/database.js";
import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { isEmailConfigured, verifySmtpConnection } from "./config/email.js";
import {
  startAppointmentEmailJobs,
  stopAppointmentEmailJobs,
} from "./jobs/appointmentEmail.jobs.js";
import { logger } from "./utils/logger.js";
import "./config/cloudinary.js";

async function start() {
  await connectDatabase();
  const app = createApp();
  const server = app.listen(env.PORT, () => {
    logger.info(`API listening on http://localhost:${env.PORT}`);
  });

  if (isEmailConfigured()) {
    const smtp = await verifySmtpConnection();
    if (smtp.ok) {
      logger.info("SMTP connection verified");
    } else {
      logger.warn("SMTP verify failed — emails may not send", {
        message: smtp.message,
      });
    }
    startAppointmentEmailJobs();
  } else {
    logger.warn("Email notifications disabled — configure SMTP_* env vars");
  }

  let shuttingDown = false;

  async function shutdown(signal) {
    if (shuttingDown) return;
    shuttingDown = true;
    logger.info(`${signal} received — shutting down`);
    stopAppointmentEmailJobs();
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 10_000).unref();
  }

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
}

start().catch((error) => {
  logger.error("Failed to start", { message: error.message });
  process.exit(1);
});