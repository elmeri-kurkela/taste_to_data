import { rateLimit } from "express-rate-limit"

export const tastingSessionLimiter = rateLimit({
  windowMs: 5 * 1000,
  limit: 1,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Too many tasting submissions. Please try again later.",
  },
})
