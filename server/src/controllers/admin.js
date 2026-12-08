import Banner from "../models/Banner.js";
import Message from "../models/Message.js";
import { Book, Consultation, Counseling, Post, Program, Testimonial } from "../models/content.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { seedContent } from "../seed/seedContent.js";

export const stats = asyncHandler(async (_req, res) => {
  const [programs, consultations, counseling, books, posts, testimonials, banners, unreadMessages] = await Promise.all([
    Program.countDocuments(), Consultation.countDocuments(), Counseling.countDocuments(), Book.countDocuments(),
    Post.countDocuments(), Testimonial.countDocuments(), Banner.countDocuments(), Message.countDocuments({ read: false }),
  ]);
  res.json({ programs, consultations, counseling, books, posts, testimonials, banners, unreadMessages });
});

/** Replaces all content and settings with the sample content. Users and messages are kept. */
export const resetSample = asyncHandler(async (req, res) => {
  if (req.body?.confirm !== true) throw new ApiError(400, 'Send { "confirm": true } to reset the content.');
  await seedContent({ reset: true });
  res.json({ message: "Sample content restored." });
});
