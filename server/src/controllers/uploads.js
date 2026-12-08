import multer from "multer";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { uploadImage } from "../utils/images.js";

export const uploadMiddleware = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) =>
    /^image\/(png|jpe?g|webp)$/.test(file.mimetype) ? cb(null, true) : cb(new ApiError(400, "Use a PNG, JPG or WebP image.")),
}).single("file");

/** POST /api/uploads (multipart, field "file"). Returns the hosted URL, for fields you want to fill yourself. */
export const uploadOne = asyncHandler(async (req, res) => {
  if (!req.file) throw new ApiError(400, 'Attach an image in the "file" field.');
  const { url, width, height } = await uploadImage(req.file.buffer, { subfolder: "uploads" });
  res.status(201).json({ url, width, height });
});
