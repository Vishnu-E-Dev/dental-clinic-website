const REDACT_KEYS = new Set([
  "password",
  "pass",
  "smtp_pass",
  "refreshToken",
  "accessToken",
  "token",
  "authorization",
  "cookie",
  "hash",
  "secret",
]);

function redactValue(key, value) {
  if (REDACT_KEYS.has(key.toLowerCase())) return "[REDACTED]";
  return value;
}

function formatPayload(payload) {
  if (!payload || typeof payload !== "object") return payload;
  const safe = {};
  for (const [key, value] of Object.entries(payload)) {
    safe[key] = redactValue(key, value);
  }
  return safe;
}

export const logger = {
  info(message, payload) {
    console.log(`[info] ${message}`, payload ? formatPayload(payload) : "");
  },
  warn(message, payload) {
    console.warn(`[warn] ${message}`, payload ? formatPayload(payload) : "");
  },
  error(message, payload) {
    console.error(`[error] ${message}`, payload ? formatPayload(payload) : "");
  },
};