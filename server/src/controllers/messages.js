import Message from "../models/Message.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const s = (v) => (typeof v === "string" ? v : "");

export const submit = asyncHandler(async (req, res) => {
  if (s(req.body.website)) return res.status(201).json({ message: "Thank you. We will be in touch." }); // honeypot field
  await Message.create({ name: s(req.body.name), email: s(req.body.email), subject: s(req.body.subject), message: s(req.body.message) });
  res.status(201).json({ message: "Thank you. We will be in touch." });
});

export const list = asyncHandler(async (_req, res) => res.json(await Message.find().sort({ createdAt: -1 })));

export const setRead = asyncHandler(async (req, res) => {
  const doc = await Message.findByIdAndUpdate(req.params.id, { read: req.body?.read !== false }, { new: true });
  if (!doc) throw new ApiError(404, "Message not found.");
  res.json(doc);
});

export const remove = asyncHandler(async (req, res) => {
  const doc = await Message.findByIdAndDelete(req.params.id);
  if (!doc) throw new ApiError(404, "Message not found.");
  res.json({ id: req.params.id, deleted: true });
});
