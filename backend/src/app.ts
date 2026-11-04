import express from "express"
import { prisma } from "./lib/prisma.js"
import { errorHandler } from "./middleware/errorHandler.js"
import { requestLogger } from "./middleware/requestLogger.js"
import { tastingSessionLimiter } from "./middleware/tastingSessionLimiter.js"
import tastingSessionRoutes from "./routes/tastingSessionRoutes.js"

const app = express()

app.use(requestLogger)
app.use("/api/tasting-sessions", tastingSessionLimiter)
app.use(express.json())
app.use("/api/tasting-sessions", tastingSessionRoutes)

app.get("/api/health", async (_req, res) => {
  try {
    // A trivial query verifies both the API process and its database connection.
    await prisma.$queryRaw`SELECT 1`

    res.json({
      message: "Database connection is working!!",
    })
  } catch (error) {
    console.error(error)

    res.status(500).json({
      message: "Database connection failed",
    })
  }
})

app.use(errorHandler)

export default app
