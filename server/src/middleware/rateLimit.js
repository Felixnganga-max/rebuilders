import rateLimit from "express-rate-limit";

const make = (windowMin, max, message) =>
  rateLimit({ windowMs: windowMin * 60 * 1000, max, standardHeaders: true, legacyHeaders: false, message: { message } });

export const apiLimiter = make(15, 600, "Too many requests. Please slow down.");
export const authLimiter = make(15, 20, "Too many attempts. Try again in a few minutes.");
export const contactLimiter = make(60, 8, "You have sent several messages already. Please try again later.");
