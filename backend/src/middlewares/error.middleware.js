import { ApiError } from "../utils/apiError.js";
import { fail } from "../utils/apiResponse.js";
import { env } from "../config/env.js";
import { logger } from "../utils/logger.js";

export function notFoundHandler(_req, res) {
  return fail(res, 404, "Route not found");
}

export function errorHandler(error, _req, res, _next) {
  if (error instanceof ApiError) {
    return fail(res, error.statusCode, error.message, error.errors);
  }

  if (error?.name === "JsonWebTokenError" || error?.name === "TokenExpiredError") {
    return fail(res, 401, "Invalid or expired token");
  }

  logger.error("Unhandled error", {
    name: error?.name,
    message: error?.message,
  });

  const message =
    env.NODE_ENV === "production"
      ? "Something went wrong"
      : error?.message || "Something went wrong";

  return fail(res, 500, message);
}