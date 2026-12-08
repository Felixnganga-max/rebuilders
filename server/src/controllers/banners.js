import Banner from "../models/Banner.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { applyImage, deleteImage } from "../utils/images.js";

// Same rules as the dashboard uploader: 6:1 shape, at least 900px wide, 2MB, PNG/JPG/WebP.
const RULES = { ratio: 6, minWidth: 900, maxBytes: 2 * 1024 * 1024 };
const checkShape = ({ width, height }) => {
  if (width < RULES.minWidth) throw new ApiError(400, `Image is too small. Minimum width is ${RULES.minWidth}px.`);
  if (Math.abs(width / height - RULES.ratio) / RULES.ratio > 0.03) {
    throw new ApiError(400, `Wrong shape (${width} x ${height}). Banners must be 6:1, for example 1800 x 300px.`);
  }
};
const imgOpts = { subfolder: "banners", maxBytes: RULES.maxBytes, check: checkShape };

const deactivateOthers = (exceptId) => Banner.updateMany({ _id: { $ne: exceptId }, active: true }, { active: false });

export const listAll = asyncHandler(async (_req, res) => res.json(await Banner.find().sort({ createdAt: -1 })));

export const getActive = asyncHandler(async (_req, res) => res.json((await Banner.findOne({ active: true }).sort({ updatedAt: -1 })) || null));

export const create = asyncHandler(async (req, res) => {
  const { title, href, image, active = true } = req.body;
  const doc = new Banner({ title, href: href || "/", active: !!active });
  await doc.validate();
  await applyImage(doc, image, imgOpts);
  await doc.save();
  if (doc.active) await deactivateOthers(doc.id);
  res.status(201).json(doc);
});

export const update = asyncHandler(async (req, res) => {
  const doc = await Banner.findById(req.params.id);
  if (!doc) throw new ApiError(404, "Banner not found.");
  const { title, href, image } = req.body;
  if (title !== undefined) doc.title = title;
  if (href !== undefined) doc.href = href;
  await doc.validate();
  await applyImage(doc, image, imgOpts);
  await doc.save();
  res.json(doc);
});

/** Turns a banner on or off. Turning one on turns every other one off. */
export const toggle = asyncHandler(async (req, res) => {
  const doc = await Banner.findById(req.params.id);
  if (!doc) throw new ApiError(404, "Banner not found.");
  doc.active = typeof req.body?.active === "boolean" ? req.body.active : !doc.active;
  await doc.save();
  if (doc.active) await deactivateOthers(doc.id);
  res.json(await Banner.find().sort({ createdAt: -1 }));
});

export const remove = asyncHandler(async (req, res) => {
  const doc = await Banner.findById(req.params.id);
  if (!doc) throw new ApiError(404, "Banner not found.");
  await deleteImage(doc.imagePublicId);
  await doc.deleteOne();
  res.json({ id: req.params.id, deleted: true });
});
