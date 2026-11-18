import app from "./app.js"
import { logger } from "./lib/logger.js"

const PORT = Number(process.env.PORT) || 3000

const server = app.listen(PORT, () => {
  logger.info({ port: PORT }, "Backend server listening")
})

server.on("error", (error) => {
  logger.fatal({ err: error, port: PORT }, "Backend server failed")
  process.exitCode = 1
})
