import { Router } from "express";
import { adminOnly, protect } from "../middleware/auth.js";
import { authLimiter, contactLimiter } from "../middleware/rateLimit.js";
import { Book, Consultation, Counseling, Post, Program, Testimonial } from "../models/content.js";
import { crudFor } from "../controllers/crud.js";
import * as auth from "../controllers/auth.js";
import * as banners from "../controllers/banners.js";
import * as settings from "../controllers/settings.js";
import * as messages from "../controllers/messages.js";
import * as admin from "../controllers/admin.js";
import { publicContent } from "../controllers/content.js";
import { uploadMiddleware, uploadOne } from "../controllers/uploads.js";

const router = Router();
const staff = [protect, adminOnly];

router.get("/health", (_req, res) => res.json({ status: "ok", time: new Date().toISOString() }));

// ---- Auth
router.post("/auth/register", authLimiter, auth.register);
router.post("/auth/login", authLimiter, auth.login);
router.post("/auth/logout", auth.logout);
router.get("/auth/me", protect, auth.me);
router.put("/auth/password", protect, authLimiter, auth.changePassword);

// ---- Public site data (one call for everything the site shows)
router.get("/content", publicContent);
router.get("/settings", settings.read);
router.get("/banners/active", banners.getActive);
router.post("/messages", contactLimiter, messages.submit);

// ---- Content lists: anyone can read, only the admin can change
const resources = [
  ["programs", Program, { label: "Program", hasImage: true, subfolder: "programs", fields: ["title", "tag", "mode", "duration", "price", "text"] }],
  ["consultations", Consultation, { label: "Consultation", hasImage: true, subfolder: "consultations", fields: ["title", "icon", "duration", "price", "text"] }],
  ["counseling", Counseling, { label: "Counseling topic", fields: ["title", "icon", "text"] }],
  ["books", Book, { label: "Book", hasImage: true, subfolder: "books", fields: ["title", "price", "tag", "blurb"] }],
  ["posts", Post, { label: "Post", hasImage: true, subfolder: "posts", fields: ["title", "category", "excerpt", "body", "date"] }],
  ["testimonials", Testimonial, { label: "Testimonial", fields: ["name", "role", "quote"] }],
];
for (const [path, Model, config] of resources) {
  const c = crudFor(Model, config);
  router.get(`/${path}`, c.list);
  router.get(`/${path}/:id`, c.get);
  router.post(`/${path}`, ...staff, c.create);
  router.put(`/${path}/:id`, ...staff, c.update);
  router.delete(`/${path}/:id`, ...staff, c.remove);
}

// ---- Dashboard only
router.get("/banners", ...staff, banners.listAll);
router.post("/banners", ...staff, banners.create);
router.put("/banners/:id", ...staff, banners.update);
router.patch("/banners/:id/toggle", ...staff, banners.toggle);
router.delete("/banners/:id", ...staff, banners.remove);

router.put("/settings/:section", ...staff, settings.updateSection);

router.get("/messages", ...staff, messages.list);
router.patch("/messages/:id/read", ...staff, messages.setRead);
router.delete("/messages/:id", ...staff, messages.remove);

router.get("/admin/stats", ...staff, admin.stats);
router.post("/admin/reset-sample", ...staff, admin.resetSample);
router.post("/uploads", ...staff, uploadMiddleware, uploadOne);

export default router;
