import Banner from "../models/Banner.js";
import { Book, Consultation, Counseling, Post, Program, Testimonial } from "../models/content.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { getSettings } from "./settings.js";
import { SETTING_SECTIONS } from "../models/Settings.js";

const newest = { createdAt: -1 };

/**
 * One request that returns everything the public site shows, in the same shape
 * as the front end's ContentContext. Only the live banner is included.
 */
export const publicContent = asyncHandler(async (_req, res) => {
  const [programs, consultations, counseling, books, posts, testimonials, live, settings] = await Promise.all([
    Program.find().sort(newest),
    Consultation.find().sort(newest),
    Counseling.find().sort(newest),
    Book.find().sort(newest),
    Post.find().sort(newest),
    Testimonial.find().sort(newest),
    Banner.find({ active: true }).sort(newest).limit(1),
    getSettings(),
  ]);
  res.set("Cache-Control", "public, max-age=30");
  res.json({
    programs, consultations, counseling, books, posts, testimonials,
    banners: live,
    settings: Object.fromEntries(SETTING_SECTIONS.map((s) => [s, settings[s]])),
  });
});
