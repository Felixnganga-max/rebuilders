import cloudinary from "../config/cloudinary.js";
import { env } from "../config/env.js";
import { ApiError } from "./ApiError.js";

export const isDataUrl = (v) => typeof v === "string" && /^data:image\/(png|jpe?g|webp);base64,/i.test(v);
export const isHttpUrl = (v) => typeof v === "string" && /^https?:\/\//i.test(v);

function requireCloudinary() {
  if (!env.cloudinary.configured) {
    throw new ApiError(503, "Image storage is not configured. Add your Cloudinary keys to the server .env file.");
  }
}

/** Approximate decoded size of a base64 data URL, in bytes. */
export const dataUrlBytes = (dataUrl) => Math.floor(((dataUrl.length - dataUrl.indexOf(",") - 1) * 3) / 4);

/** Uploads a data URL (or a Buffer) and returns { url, publicId, width, height }. */
export async function uploadImage(source, { subfolder = "" } = {}) {
  requireCloudinary();
  const folder = [env.cloudinary.folder, subfolder].filter(Boolean).join("/");
  try {
    if (Buffer.isBuffer(source)) {
      return await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream({ folder, resource_type: "image" }, (err, r) => (err ? reject(err) : resolve(r)));
        stream.end(source);
      }).then(pick);
    }
    return pick(await cloudinary.uploader.upload(source, { folder, resource_type: "image" }));
  } catch (err) {
    if (err instanceof ApiError) throw err;
    console.error("[cloudinary] upload failed:", err.message || err);
    throw new ApiError(502, "Image upload failed. Check your Cloudinary keys and try again.");
  }
}
const pick = (r) => ({ url: r.secure_url, publicId: r.public_id, width: r.width, height: r.height });

/** Best effort delete. Never throws: a stale image must not block a content change. */
export async function deleteImage(publicId) {
  if (!publicId || !env.cloudinary.configured) return;
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (err) {
    console.warn("[cloudinary] could not delete", publicId, err.message || err);
  }
}

/**
 * Applies an incoming image value to a document.
 *  - data URL  -> uploaded to Cloudinary, old upload removed
 *  - http URL  -> stored as is (e.g. a stock photo), old upload removed
 *  - ""/null   -> image cleared, old upload removed
 *  - undefined -> untouched
 * `check(meta)` may throw to reject an upload (used for banner dimensions).
 */
export async function applyImage(doc, value, { field = "image", subfolder = "", maxBytes = 5 * 1024 * 1024, check } = {}) {
  if (value === undefined) return;
  const idField = `${field}PublicId`;
  const oldId = doc[idField];

  if (isDataUrl(value)) {
    if (dataUrlBytes(value) > maxBytes) throw new ApiError(413, `Image is too large. Maximum is ${Math.round(maxBytes / 1048576)}MB.`);
    const up = await uploadImage(value, { subfolder });
    if (check) {
      try {
        check(up);
      } catch (e) {
        await deleteImage(up.publicId);
        throw e;
      }
    }
    doc[field] = up.url;
    doc[idField] = up.publicId;
    if (oldId) await deleteImage(oldId);
  } else if (isHttpUrl(value)) {
    if (value === doc[field]) return;
    doc[field] = value;
    doc[idField] = "";
    if (oldId) await deleteImage(oldId);
  } else if (!value) {
    doc[field] = "";
    doc[idField] = "";
    if (oldId) await deleteImage(oldId);
  } else {
    throw new ApiError(400, "Image must be a PNG, JPG or WebP upload or a web address.");
  }
}
