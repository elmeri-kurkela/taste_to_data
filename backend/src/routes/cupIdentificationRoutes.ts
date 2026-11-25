import { Router } from "express";
import { assignBeerToSessions } from "../services/cupIdentificationService.js";

const router = Router();

router.post("/", async (req, res) => {
  const { glass, productId, sessionCode } = req.body ?? {};

  if (
    typeof glass !== "string" ||
    !/^[A-J]$/.test(glass) ||
    typeof productId !== "number" ||
    !Number.isInteger(productId) ||
    productId <= 0 ||
    typeof sessionCode !== "string" ||
    !/^\d{8}$/.test(sessionCode)
  ) {
    res.status(400).json({
      message: "Invalid form data",
    });
    return;
  }

  // Validate the date represented by ddmmyyyy
  const day = Number(sessionCode.slice(0, 2));
  const month = Number(sessionCode.slice(2, 4));
  const year = Number(sessionCode.slice(4, 8));

  const parsedDate = new Date(Date.UTC(year, month - 1, day));

  if (
    parsedDate.getUTCDate() !== day ||
    parsedDate.getUTCMonth() + 1 !== month ||
    parsedDate.getUTCFullYear() !== year
  ) {
    res.status(400).json({
      message: "Invalid session date",
    });
    return;
  }

  try {
    const result = await assignBeerToSessions({
      glass,
      productId,
      sessionCode,
    });

    if (result.status === "beer-not-found") {
      res.status(404).json({
        message: "Product not found",
      });
      return;
    }

    if (result.status === "sessions-not-found") {
      res.status(404).json({
        message: "No matching tasting sessions",
      });
      return;
    }

    if (result.status === "conflict") {
      res.status(409).json({
        message: "Tasting session already linked to another product",
      });
      return;
    }

    res.status(200).json(result);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to update tasting sessions",
    });
  }
});

export default router;
