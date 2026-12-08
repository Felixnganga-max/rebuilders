import { ApiError } from "../utils/ApiError.js";

export const notFound = (req, _res, next) => next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));

export function errorHandler(err, _req, res, _next) {
  let status = err.status || 500;
  let message = err.message || "Something went wrong.";
  let details = err.details;

  if (err.name === "ValidationError") {
    status = 400;
    details = Object.fromEntries(Object.entries(err.errors).map(([k, e]) => [k, e.message]));
    const [field, msg] = Object.entries(details)[0] || [];
    const nice = (field || "").replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
    message = msg === "This field is required" ? `${nice} is required.` : msg || "Invalid data.";
  } else if (err.name === "CastError") {
    status = 404;
    message = "Not found.";
  } else if (err.code === 11000) {
    status = 409;
    message = "That value is already in use.";
  } else if (err.type === "entity.too.large") {
    status = 413;
    message = "That upload is too large.";
  } else if (err.type === "entity.parse.failed") {
    status = 400;
    message = "Request body is not valid JSON.";
  } else if (err.name === "MulterError") {
    status = 400;
    message = err.code === "LIMIT_FILE_SIZE" ? "Image is too large. Maximum is 5MB." : err.message;
  }

  if (status >= 500) console.error(err);
  res.status(status).json({ message: status >= 500 && process.env.NODE_ENV === "production" ? "Something went wrong." : message, ...(details && { details }) });
}
