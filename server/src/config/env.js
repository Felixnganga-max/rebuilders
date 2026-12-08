import "dotenv/config";

const isPlaceholder = (v) => !v || /^(your_|replace_me)/i.test(v);

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  isProd: process.env.NODE_ENV === "production",
  port: Number(process.env.PORT) || 5000,
  clientUrls: (process.env.CLIENT_URL || "http://localhost:5173").split(",").map((s) => s.trim()).filter(Boolean),
  mongoUri: process.env.MONGODB_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  cookieSameSite: process.env.COOKIE_SAMESITE || "lax",
  admin: {
    name: process.env.ADMIN_NAME || "Admin",
    email: process.env.ADMIN_EMAIL,
    password: process.env.ADMIN_PASSWORD,
  },
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET,
    folder: process.env.CLOUDINARY_FOLDER || "rebuilders",
    configured:
      !isPlaceholder(process.env.CLOUDINARY_CLOUD_NAME) &&
      !isPlaceholder(process.env.CLOUDINARY_API_KEY) &&
      !isPlaceholder(process.env.CLOUDINARY_API_SECRET),
  },
  autoSeed: process.env.AUTO_SEED !== "false",
};

export function assertEnv() {
  const missing = [];
  if (!env.mongoUri) missing.push("MONGODB_URI");
  if (isPlaceholder(env.jwtSecret)) {
    if (env.isProd) missing.push("JWT_SECRET");
    else console.warn("[env] JWT_SECRET is a placeholder. Fine for local work, replace it before deploying.");
  }
  if (missing.length) {
    console.error(`[env] Missing or placeholder values in .env: ${missing.join(", ")}`);
    process.exit(1);
  }
  if (!env.cloudinary.configured) {
    console.warn("[env] Cloudinary keys are placeholders. Image uploads will be refused until you add them.");
  }
}
