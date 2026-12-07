import { Readable } from "node:stream";
import { env } from "../config/env.js";
import { cloudinary, isCloudinaryConfigured } from "../config/cloudinary.js";
import { ApiError } from "../utils/apiError.js";

const FOLDER = "dental-clinic/doctors";

export function assertCloudinaryReady() {
  if (!isCloudinaryConfigured) {
    throw new ApiError(503, "Cloudinary is not configured");
  }
}

/**
 * Live check: env present + Cloudinary API ping.
 * Safe for health endpoints — does not return secrets.
 */
export async function checkCloudinaryStatus() {
  const cloudName = env.CLOUDINARY_CLOUD_NAME?.trim() || null;
  const configured = isCloudinaryConfigured;

  if (!configured) {
    return {
      configured: false,
      ok: false,
      cloudName,
      message: "CLOUDINARY_CLOUD_NAME / API_KEY / API_SECRET missing or incomplete",
    };
  }

  try {
    const result = await cloudinary.api.ping();
    const status = result?.status || "ok";
    return {
      configured: true,
      ok: status === "ok",
      cloudName,
      status,
      folder: FOLDER,
      message:
        status === "ok"
          ? "Cloudinary cloud name and credentials are working"
          : `Cloudinary responded with status: ${status}`,
    };
  } catch (error) {
    return {
      configured: true,
      ok: false,
      cloudName,
      message: error?.message || "Cloudinary ping failed (check cloud name / API key / secret)",
    };
  }
}

export function optimizedUrl(publicId, { width, height, crop = "fill" } = {}) {
  if (!publicId || !isCloudinaryConfigured) return null;
  return cloudinary.url(publicId, {
    secure: true,
    transformation: [
      { fetch_format: "auto", quality: "auto" },
      width || height
        ? {
            width: width || undefined,
            height: height || undefined,
            crop,
            gravity: "face",
          }
        : {},
    ].filter((t) => Object.keys(t).length),
  });
}

export async function uploadImageBuffer(
  buffer,
  {
    filename,
    folder = FOLDER,
    preserveFullFrame = false,
    faceCrop = false,
  } = {},
) {
  assertCloudinaryReady();

  let transformation = [{ fetch_format: "auto", quality: "auto:good" }];
  if (faceCrop) {
    transformation = [
      {
        width: 1200,
        height: 1500,
        crop: "fill",
        gravity: "face",
        quality: "auto:good",
        fetch_format: "auto",
      },
    ];
  } else if (preserveFullFrame) {
    transformation = [
      {
        width: 1600,
        crop: "limit",
        quality: "auto:good",
        fetch_format: "auto",
      },
    ];
  }

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
        overwrite: false,
        unique_filename: true,
        use_filename: Boolean(filename),
        transformation,
      },
      (error, result) => {
        if (error) {
          reject(new ApiError(502, error.message || "Cloudinary upload failed"));
          return;
        }
        resolve({
          url: result.secure_url,
          publicId: result.public_id,
          width: result.width,
          height: result.height,
          format: result.format,
          bytes: result.bytes,
        });
      },
    );

    Readable.from(buffer).pipe(stream);
  });
}

/** @deprecated Prefer uploadImageBuffer — kept for doctor service imports. */
export async function uploadDoctorImageBuffer(buffer, options = {}) {
  return uploadImageBuffer(buffer, { folder: FOLDER, ...options });
}

export async function deleteCloudinaryAsset(publicId) {
  if (!publicId || !isCloudinaryConfigured) return { result: "skipped" };
  try {
    return await cloudinary.uploader.destroy(publicId, {
      resource_type: "image",
      invalidate: true,
    });
  } catch {
    return { result: "error" };
  }
}

export async function safeDeleteIfUnreferenced(publicId, { Doctor, excludeId } = {}) {
  if (!publicId) return;
  const filter = {
    $or: [
      { imagePublicId: publicId },
      { portraitPublicId: publicId },
      { ogImagePublicId: publicId },
    ],
  };
  if (excludeId) filter._id = { $ne: excludeId };
  const stillUsed = await Doctor.countDocuments(filter);
  if (stillUsed > 0) return;
  await deleteCloudinaryAsset(publicId);
}