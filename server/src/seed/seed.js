// npm run seed          fill an empty database with the sample content
// npm run seed:reset    replace all content with the sample content
import mongoose from "mongoose";
import { assertEnv } from "../config/env.js";
import { connectDB } from "../config/db.js";
import { ensureAdmin } from "./ensureAdmin.js";
import { seedContent } from "./seedContent.js";

assertEnv();
await connectDB();
const reset = process.argv.includes("--reset");
const done = await seedContent({ reset });
console.log(done ? `[seed] sample content ${reset ? "restored" : "added"}.` : "[seed] database already has content. Use --reset to replace it.");
await ensureAdmin();
await mongoose.disconnect();
