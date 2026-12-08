import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const signToken = (userId) => jwt.sign({ id: userId }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });
export const verifyToken = (token) => jwt.verify(token, env.jwtSecret);

const days = (s) => {
  const m = /^(\d+)([dhm])$/.exec(s);
  if (!m) return 7 * 864e5;
  return Number(m[1]) * { d: 864e5, h: 36e5, m: 6e4 }[m[2]];
};

export function setAuthCookie(res, token) {
  res.cookie("token", token, {
    httpOnly: true,
    secure: env.isProd || env.cookieSameSite === "none",
    sameSite: env.cookieSameSite,
    maxAge: days(env.jwtExpiresIn),
  });
}
export const clearAuthCookie = (res) =>
  res.clearCookie("token", { httpOnly: true, secure: env.isProd || env.cookieSameSite === "none", sameSite: env.cookieSameSite });
