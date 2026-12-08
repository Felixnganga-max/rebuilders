import { env } from "../config/env.js";
import User from "../models/User.js";

/** Creates the dashboard admin from .env if that email has no account yet. */
export async function ensureAdmin() {
  const { name, email, password } = env.admin;
  if (!email || !password) return null;
  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    if (existing.role !== "admin") {
      existing.role = "admin";
      await existing.save();
    }
    return existing;
  }
  const user = await User.create({ name, email, passwordHash: await User.hashPassword(password), role: "admin" });
  console.log(`[admin] created dashboard admin ${user.email}`);
  return user;
}
