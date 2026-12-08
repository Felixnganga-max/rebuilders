import app from "./app.js";
import { connectDB } from "./config/db.js";
import { assertEnv, env } from "./config/env.js";
import { ensureAdmin } from "./seed/ensureAdmin.js";
import { seedContent } from "./seed/seedContent.js";

assertEnv();
await connectDB();
await ensureAdmin();
if (env.autoSeed && (await seedContent())) console.log("[seed] empty database filled with the sample content.");

app.listen(env.port, () => console.log(`[server] http://localhost:${env.port}  (${env.nodeEnv})`));

process.on("unhandledRejection", (err) => console.error("[unhandledRejection]", err));
