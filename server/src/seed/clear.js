// npm run clear-content   delete all programs, books, posts, banners, settings... (users and messages are kept)
import mongoose from "mongoose";
import { assertEnv } from "../config/env.js";
import { connectDB } from "../config/db.js";
import { clearContent } from "./seedContent.js";

assertEnv();
await connectDB();
await clearContent();
console.log("[clear] all content and settings deleted. Add your own from the dashboard.");
await mongoose.disconnect();
