import Banner from "../models/Banner.js";
import { Book, Consultation, Counseling, Post, Program, Testimonial } from "../models/content.js";
import Settings from "../models/Settings.js";
import { deleteImage } from "../utils/images.js";
import { seedData } from "./loadSeed.js";

const lists = [
  [Program, "programs"], [Consultation, "consultations"], [Counseling, "counseling"],
  [Book, "books"], [Post, "posts"], [Testimonial, "testimonials"], [Banner, "banners"],
];

/** Deletes all content and settings (users and messages are kept) so the dashboard starts from nothing. */
export async function clearContent() {
  for (const [M] of lists) {
    const old = await M.find({ imagePublicId: { $exists: true, $ne: "" } }).select("imagePublicId");
    await Promise.all(old.map((d) => deleteImage(d.imagePublicId)));
    await M.deleteMany({});
  }
  await Settings.deleteMany({});
}

/**
 * Fills the content collections with the sample content from the front end.
 * reset=false: only runs when every collection is empty (safe on every start).
 * reset=true : wipes content and settings first (users and messages are kept).
 */
export async function seedContent({ reset = false } = {}) {
  if (!reset) {
    const counts = await Promise.all(lists.map(([M]) => M.estimatedDocumentCount()));
    if (counts.some((c) => c > 0) || (await Settings.exists({ key: "main" }))) return false;
  } else {
    for (const [M] of lists) {
      const old = await M.find({ imagePublicId: { $exists: true, $ne: "" } }).select("imagePublicId");
      await Promise.all(old.map((d) => deleteImage(d.imagePublicId)));
      await M.deleteMany({});
    }
    await Settings.deleteMany({});
  }
  const now = Date.now();
  for (const [Model, key] of lists) {
    // staggered timestamps keep the sample order (first item = newest)
    await Model.insertMany(seedData[key].map((item, i) => ({ ...item, createdAt: new Date(now - i * 1000) })));
  }
  await Settings.create({ key: "main", ...seedData.settings });
  return true;
}
