// npm run create-admin -- "Name" email@example.com password
import mongoose from "mongoose";
import { assertEnv } from "../config/env.js";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";

const [name, email, password] = process.argv.slice(2);
if (!name || !email || !password || password.length < 8) {
  console.error('Usage: npm run create-admin -- "Name" email@example.com password(8+ characters)');
  process.exit(1);
}
assertEnv();
await connectDB();
const passwordHash = await User.hashPassword(password);
const user = await User.findOneAndUpdate({ email: email.toLowerCase() }, { name, passwordHash, role: "admin" }, { upsert: true, new: true, setDefaultsOnInsert: true });
console.log(`[admin] ${user.email} is now an admin.`);
await mongoose.disconnect();
