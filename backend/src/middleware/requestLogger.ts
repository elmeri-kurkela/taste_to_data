import { randomUUID } from "node:crypto"
import { pinoHttp } from "pino-http"
import { logger } from "../lib/logger.js"

export const requestLogger = pinoHttp({
  logger,
  genReqId: (_req, res) => {
    // Generate an internal correlation ID and return it so clients can report it.
    const requestId = randomUUID()
    res.setHeader("X-Request-Id", requestId)
    return requestId
  },
  serializers: {
    // Keep request logs to safe fields; omit headers, bodies, and query strings.
    req: (req) => ({
      id: req.id,
      method: req.method,
      url: req.url?.split("?")[0],
    }),
    res: (res) => ({
      statusCode: res.statusCode,
    }),
  },
})
