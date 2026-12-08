import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { jsonPlugin } from "./plugin.js";

const schema = new mongoose.Schema(
  {
    name: { type: String, trim: true, required: [true, "Name is required"], maxlength: 100 },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      required: [true, "Email is required"],
      unique: true,
      match: [/^\S+@\S+\.\S+$/, "Enter a valid email address"],
    },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ["admin", "member"], default: "member" },
  },
  { timestamps: true }
);

schema.statics.hashPassword = (password) => bcrypt.hash(password, 12);
schema.methods.checkPassword = function (password) {
  return bcrypt.compare(password, this.passwordHash);
};
schema.plugin(jsonPlugin);
export default mongoose.model("User", schema);
