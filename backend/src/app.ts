import cookieParser from "cookie-parser"
import express from "express"
import { prisma } from "./lib/prisma.js"
import { errorHandler } from "./middleware/errorHandler.js"
import { requestLogger } from "./middleware/requestLogger.js"
import { requireAuth } from "./middleware/requireAuth.js"
import authRouter from "./routes/auth.js"
import cupIdentificationRoutes from "./routes/cupIdentificationRoutes.js"
import productRoutes from "./routes/productRoutes.js"
import tastingSessionRoutes from "./routes/tastingSessionRoutes.js"

const app = express()

app.use(requestLogger)
app.use(express.json())
app.use(cookieParser())
app.use("/api/auth", authRouter)
app.use("/api/tasting-sessions", tastingSessionRoutes)

app.use(express.json())
app.use("/api/tasting-sessions", tastingSessionRoutes)
app.use("/api/cup-identifications", requireAuth, cupIdentificationRoutes)
app.use("/api/products", requireAuth, productRoutes)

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
