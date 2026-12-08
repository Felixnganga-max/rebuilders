import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { applyImage } from "../utils/images.js";

/**
 * Builds list/get/create/update/remove handlers for a content model.
 *  fields:     the only body keys a client may set (everything else is ignored)
 *  hasImage:   model has image + imagePublicId, handled through Cloudinary
 */
export function crudFor(Model, { label, fields, hasImage = false, subfolder = "" }) {
  const pickFields = (body = {}) => Object.fromEntries(fields.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));
  const find = async (id) => {
    const doc = await Model.findById(id);
    if (!doc) throw new ApiError(404, `${label} not found.`);
    return doc;
  };

  return {
    list: asyncHandler(async (_req, res) => {
      res.json(await Model.find().sort({ createdAt: -1 }));
    }),

    get: asyncHandler(async (req, res) => {
      res.json(await find(req.params.id));
    }),

    create: asyncHandler(async (req, res) => {
      const doc = new Model(pickFields(req.body));
      await doc.validate();
      if (hasImage) await applyImage(doc, req.body.image, { subfolder });
      await doc.save();
      res.status(201).json(doc);
    }),

    update: asyncHandler(async (req, res) => {
      const doc = await find(req.params.id);
      doc.set(pickFields(req.body));
      await doc.validate();
      if (hasImage) await applyImage(doc, req.body.image, { subfolder });
      await doc.save();
      res.json(doc);
    }),

    remove: asyncHandler(async (req, res) => {
      const doc = await find(req.params.id);
      if (hasImage && doc.imagePublicId) await (await import("../utils/images.js")).deleteImage(doc.imagePublicId);
      await doc.deleteOne();
      res.json({ id: req.params.id, deleted: true });
    }),
  };
}
