import type { ErrorRequestHandler } from "express"
import { logger } from "../lib/logger.js"

function getStatusCode(error: unknown): number {
  if (typeof error !== "object" || error === null) {
    return 500
  }

  const candidate = error as { status?: unknown; statusCode?: unknown }
  const status = candidate.statusCode ?? candidate.status

  // Preserve valid HTTP statuses from middleware such as the JSON body parser.
  return typeof status === "number" && status >= 400 && status < 600
    ? status
    : 500
}

export const errorHandler: ErrorRequestHandler = (error, req, res, next) => {
  // Let Express handle connection errors when headers have already been sent.
  if (res.headersSent) {
    next(error)
    return
  }

  const statusCode = getStatusCode(error)
  const normalizedError =
    error instanceof Error ? error : new Error("An unknown request error occurred.")
  const requestId = req.id

  // Client errors are expected input failures; server errors need investigation.
  if (statusCode >= 500) {
    logger.error(
      { err: normalizedError, requestId, statusCode },
      "Unhandled request error",
    )
  }

  // Return a safe message and request ID without exposing internal details.
  res.status(statusCode).json({
    message: statusCode >= 500 ? "Internal server error." : "Invalid request.",
    requestId,
  })
}
