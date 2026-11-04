import { randomUUID } from "node:crypto"
import { pinoHttp } from "pino-http"
import { logger } from "../lib/logger.js"

export const requestLogger = pinoHttp({
  logger,
  genReqId: (_req, res) => {
    const requestId = randomUUID()
    res.setHeader("X-Request-Id", requestId)
    return requestId
  },
  serializers: {
    req: (req) => ({
      id: req.id,
      method: req.method,
      url: req.url?.split("?")[0],
    }),
    res: (res) => ({
      statusCode: res.statusCode,
    }),
  },
  customLogLevel: (_req, res, error) =>
    error || res.statusCode >= 500 ? "error" : "info",
})
