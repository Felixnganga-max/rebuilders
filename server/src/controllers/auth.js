import User from "../models/User.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { clearAuthCookie, setAuthCookie, signToken } from "../utils/token.js";

const respond = (res, user, status = 200) => {
  const token = signToken(user.id);
  setAuthCookie(res, token);
  res.status(status).json({ user, token });
};
const str = (v) => (typeof v === "string" ? v : "");

/** Public sign up always creates a normal member. Admins are created from .env or the create-admin script. */
export const register = asyncHandler(async (req, res) => {
  const name = str(req.body.name).trim();
  const email = str(req.body.email).trim().toLowerCase();
  const password = str(req.body.password);
  if (password.length < 8) throw new ApiError(400, "Password must be at least 8 characters.");
  if (await User.findOne({ email })) throw new ApiError(409, "An account with that email already exists.");
  const user = await User.create({ name, email, passwordHash: await User.hashPassword(password), role: "member" });
  respond(res, user, 201);
});

export const login = asyncHandler(async (req, res) => {
  const email = str(req.body.email).trim().toLowerCase();
  const password = str(req.body.password);
  const user = await User.findOne({ email }).select("+passwordHash");
  if (!user || !(await user.checkPassword(password))) throw new ApiError(401, "Incorrect email or password.");
  respond(res, user);
});

export const logout = (_req, res) => {
  clearAuthCookie(res);
  res.json({ message: "Logged out." });
};

export const me = (req, res) => res.json({ user: req.user });

export const changePassword = asyncHandler(async (req, res) => {
  const current = str(req.body.currentPassword);
  const next = str(req.body.newPassword);
  if (next.length < 8) throw new ApiError(400, "New password must be at least 8 characters.");
  const user = await User.findById(req.user.id).select("+passwordHash");
  if (!(await user.checkPassword(current))) throw new ApiError(401, "Current password is incorrect.");
  user.passwordHash = await User.hashPassword(next);
  await user.save();
  respond(res, user);
});
