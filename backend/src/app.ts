import express from "express"
import path from "node:path"
import { prisma } from "./lib/prisma.js"
import { errorHandler } from "./middleware/errorHandler.js"
import { requestLogger } from "./middleware/requestLogger.js"
import { tastingSessionLimiter } from "./middleware/tastingSessionLimiter.js"
import tastingSessionRoutes from "./routes/tastingSessionRoutes.js"

const app = express()

app.use(requestLogger)
app.post("/api/tasting-sessions", tastingSessionLimiter)
app.use(express.json())
app.use("/api/tasting-sessions", tastingSessionRoutes)

app.get("/api/health", async (_req, res) => {
  // A trivial query verifies both the API process and its database connection.
  await prisma.$queryRaw`SELECT 1`

  res.json({
    message: "Database connection is working!!",
  })
})

// Unknown API paths must remain API errors instead of receiving the frontend shell.
app.use("/api", (_req, res) => {
  res.status(404).json({ message: "API route not found." })
})

const frontendDist = path.resolve(process.cwd(), "dist")
app.use(express.static(frontendDist))

// Support client-side routes such as /results in production.
app.get("/{*path}", (_req, res, next) => {
  res.sendFile(path.join(frontendDist, "index.html"), (error) => {
    if (error) next(error)
  })
})

app.use(errorHandler)

export default app
