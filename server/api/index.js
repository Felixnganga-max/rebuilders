import app from "../src/app.js";
import { connectDB } from "../src/config/db.js";
import { assertEnv } from "../src/config/env.js";

export default async function handler(req, res) {
  try {
    assertEnv();
    await connectDB();
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
  return app(req, res);
}