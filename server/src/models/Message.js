import mongoose from "mongoose";
import { jsonPlugin } from "./plugin.js";

const schema = new mongoose.Schema(
  {
    name: { type: String, trim: true, required: true, maxlength: 100 },
    email: { type: String, trim: true, lowercase: true, required: true, match: /^\S+@\S+\.\S+$/ },
    subject: { type: String, trim: true, required: true, maxlength: 200 },
    message: { type: String, trim: true, required: true, maxlength: 5000 },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);
schema.plugin(jsonPlugin);
export default mongoose.model("Message", schema);
