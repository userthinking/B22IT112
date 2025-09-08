import { Log } from '../utils/logger.js';

export const loggingMiddleware = (req, res, next) => {
  Log(
    "backend",
    "info",
    "api-request",
    `Incoming ${req.method} request to ${req.originalUrl}`
  );
  next();
};
