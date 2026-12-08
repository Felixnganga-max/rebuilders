import mongoose from "mongoose";
import { jsonPlugin } from "./plugin.js";

const schema = new mongoose.Schema(
  {
    title: { type: String, trim: true, required: true, maxlength: 200 },
    href: { type: String, trim: true, default: "/" },
    image: { type: String, default: "" },
    imagePublicId: { type: String, default: "" },
    active: { type: Boolean, default: false },
  },
  { timestamps: true }
);
schema.plugin(jsonPlugin);
export default mongoose.model("Banner", schema);
