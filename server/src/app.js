import compression from "compression";
import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env.js";
import { errorHandler, notFound } from "./middleware/error.js";
import { apiLimiter } from "./middleware/rateLimit.js";
import routes from "./routes/index.js";

const app = express();
app.set("trust proxy", 1); // correct client IPs behind cPanel, Render, Railway, Nginx...

app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(
  cors({
    origin(origin, cb) {
      if (!origin || env.clientUrls.includes(origin)) return cb(null, true);
      cb(Object.assign(new Error(`Origin ${origin} is not allowed. Add it to CLIENT_URL in .env.`), { status: 403 }));
    },
    credentials: true,
  })
);
app.use(compression());
app.use(express.json({ limit: "8mb" })); // dashboard sends resized images as data URLs
app.use(cookieParser());
if (!env.isProd) app.use(morgan("dev"));

app.get("/", (_req, res) => res.json({ name: "Rebuilders International API", docs: "/api/health" }));
app.use("/api", apiLimiter, routes);
app.use(notFound);
app.use(errorHandler);

export default app;
