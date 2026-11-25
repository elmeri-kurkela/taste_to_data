import { Router } from "express";
import { prisma } from "../lib/prisma.js";

const router = Router();

// Get all existing products
router.get("/", async (_req, res) => {
  try {
    const products = await prisma.bEER.findMany({
      orderBy: {
        beer_name: "asc",
      },
    });

    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to load products",
    });
  }
});

// Create a new product
router.post("/", async (req, res) => {
  try {
    const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";

    if (!name || name.length > 100) {
      res.status(400).json({
        message: "Invalid product name",
      });
      return;
    }

    const existingProduct = await prisma.bEER.findFirst({
      where: {
        beer_name: {
          equals: name,
          mode: "insensitive",
        },
      },
    });

    if (existingProduct) {
      res.status(409).json({
        message: "Product already exists",
        product: existingProduct,
      });
      return;
    }

    const product = await prisma.bEER.create({
      data: {
        beer_name: name,
      },
    });

    res.status(201).json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to create product",
    });
  }
});

export default router;
