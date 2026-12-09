import Settings, { SETTING_SECTIONS } from "../models/Settings.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
// Blank starting settings: the dashboard fills these in.
const blank = {
  site: { name: "Rebuilders International", tagline: "Rebuilding lives, leaders and organizations", email: "", phone: "", whatsapp: "", location: "", hours: [] },
  calendly: { programs: "", consultations: "", counseling: "", general: "" },
  socials: [
    { id: "facebook", label: "Facebook", href: "" },
    { id: "instagram", label: "Instagram", href: "" },
    { id: "youtube", label: "YouTube", href: "" },
    { id: "linkedin", label: "LinkedIn", href: "" },
    { id: "twitter", label: "X / Twitter", href: "" },
  ],
  payment: { intro: "", methods: [], proofNote: "" },
  counseling: { duration: "", price: "", modes: "", note: "" },
};

/** Returns the settings document, creating it from the sample values the first time. */
export async function getSettings() {
  let doc = await Settings.findOne({ key: "main" });
  if (!doc) doc = await Settings.create({ key: "main", ...blank });
  return doc;
}

const shape = (doc) => Object.fromEntries(SETTING_SECTIONS.map((s) => [s, doc[s]]));

export const read = asyncHandler(async (_req, res) => res.json(shape(await getSettings())));

const validators = {
  site: (v) => v && typeof v === "object" && !Array.isArray(v) && Array.isArray(v.hours),
  calendly: (v) => v && typeof v === "object" && !Array.isArray(v),
  socials: (v) => Array.isArray(v) && v.every((s) => s && typeof s.id === "string" && typeof s.href === "string"),
  payment: (v) => v && Array.isArray(v.methods) && v.methods.every((m) => Array.isArray(m.lines)),
  counseling: (v) => v && typeof v === "object" && !Array.isArray(v),
};

/** PUT /api/settings/:section with the section's new value as the JSON body. */
export const updateSection = asyncHandler(async (req, res) => {
  const { section } = req.params;
  if (!SETTING_SECTIONS.includes(section)) throw new ApiError(404, "Unknown settings section.");
  const value = req.body;
  if (!validators[section](value)) throw new ApiError(400, `That is not valid ${section} data.`);
  const doc = await getSettings();
  doc.set(section, value);
  doc.markModified(section);
  await doc.save();
  res.json(shape(doc));
});
