import mongoose from "mongoose";
import { jsonPlugin } from "./plugin.js";

/** One document holds every site-wide setting the dashboard edits. */
const schema = new mongoose.Schema(
  {
    key: { type: String, default: "main", unique: true },
    site: { type: mongoose.Schema.Types.Mixed, default: {} },
    calendly: { type: mongoose.Schema.Types.Mixed, default: {} },
    socials: { type: mongoose.Schema.Types.Mixed, default: [] },
    payment: { type: mongoose.Schema.Types.Mixed, default: {} },
    counseling: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true, minimize: false }
);
schema.plugin(jsonPlugin);
export default mongoose.model("Settings", schema);

export const SETTING_SECTIONS = ["site", "calendly", "socials", "payment", "counseling"];
