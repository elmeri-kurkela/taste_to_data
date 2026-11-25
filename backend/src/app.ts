import express from "express";
import cookieParser from "cookie-parser";
import { prisma } from "./lib/prisma.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { requestLogger } from "./middleware/requestLogger.js";
import { tastingSessionLimiter } from "./middleware/tastingSessionLimiter.js";
import tastingSessionRoutes from "./routes/tastingSessionRoutes.js";
import authRouter from "./routes/auth.js";

const app = express();

app.use(requestLogger);
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRouter);
app.use("/api/tasting-sessions", tastingSessionLimiter);

app.use("/api/tasting-sessions", tastingSessionRoutes);

app.get("/api/health", async (_req, res) => {
  // A trivial query verifies both the API process and its database connection.
  await prisma.$queryRaw`SELECT 1`;

  res.json({
    message: "Database connection is working!!",
  });
});

app.use(errorHandler);

export default app;
