import User from "../models/User.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { verifyToken } from "../utils/token.js";

const tokenFrom = (req) => {
  const h = req.headers.authorization;
  if (h?.startsWith("Bearer ")) return h.slice(7);
  return req.cookies?.token;
};

export const protect = asyncHandler(async (req, _res, next) => {
  const token = tokenFrom(req);
  if (!token) throw new ApiError(401, "Please log in to continue.");
  let payload;
  try {
    payload = verifyToken(token);
  } catch {
    throw new ApiError(401, "Your session has expired. Please log in again.");
  }
  const user = await User.findById(payload.id);
  if (!user) throw new ApiError(401, "This account no longer exists.");
  req.user = user;
  next();
});

export const adminOnly = (req, _res, next) =>
  req.user?.role === "admin" ? next() : next(new ApiError(403, "Only the site admin can do this."));
