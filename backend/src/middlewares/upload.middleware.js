import multer from "multer";
import { ApiError } from "../utils/apiError.js";

const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/jpg"]);
const MAX_BYTES = 5 * 1024 * 1024;

const storage = multer.memoryStorage();

const imageUpload = multer({
  storage,
  limits: { fileSize: MAX_BYTES, files: 1 },
  fileFilter(_req, file, cb) {
    if (!ALLOWED.has(file.mimetype)) {
      cb(new ApiError(400, "Only JPG, PNG, or WebP images are allowed"));
      return;
    }
    cb(null, true);
  },
}).single("image");

export const doctorImageUpload = imageUpload;
export const blogImageUpload = imageUpload;
export const testimonialImageUpload = imageUpload;

export function handleMulterError(error, _req, _res, next) {
  if (error instanceof multer.MulterError) {
    if (error.code === "LIMIT_FILE_SIZE") {
      next(new ApiError(400, "Image must be 5MB or smaller"));
      return;
    }
    next(new ApiError(400, error.message));
    return;
  }
  next(error);
}