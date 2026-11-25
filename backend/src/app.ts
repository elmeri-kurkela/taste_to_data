import express from "express";
import { prisma } from "./lib/prisma.js";
import tastingSessionRoutes from "./routes/tastingSessionRoutes.js";
import cupIdentificationRoutes from "./routes/cupIdentificationRoutes.js";
import productRoutes from "./routes/productRoutes.js";

const app = express();

app.use(express.json());
app.use("/api/tasting-sessions", tastingSessionRoutes);
app.use("/api/cup-identifications", cupIdentificationRoutes);
app.use("/api/products", productRoutes);
app.get("/api/health", async (_req, res) => {
  try {
    // A trivial query verifies both the API process and its database connection.
    await prisma.$queryRaw`SELECT 1`;

    res.json({
      message: "Database connection is working!!",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Database connection failed",
    });
  }
});

export default app;
