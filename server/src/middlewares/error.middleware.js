import env from "../config/env.js";
import { createError } from "../utils/createError.js";

export const notFound = (req, res, next) => {
  next(createError(404, `Route ${req.originalUrl} नहीं मिला`));
};

export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.isOperational ? err.message : "कुछ गलत हो गया";

  if (env.NODE_ENV === "development") {
    console.error(err);
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(env.NODE_ENV === "development" && { stack: err.stack }),
  });
};