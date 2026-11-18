import { Router } from "express";
import {
  getTastingSessions,
  saveTastingSession,
} from "../services/tastingSessionService.js";
import { sanitizeAndValidateTastingSession } from "../validation/tastingSessionValidation.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

router.get("/", requireAuth, async (_req, res) => {
  const tastingSessions = await getTastingSessions();

  res.json(tastingSessions);
});

router.get("/", async (_req, res) => {
  const tastingSessions = await getTastingSessions()

  res.json(tastingSessions)
})

router.post("/", async (req, res) => {
  // Validate and sanitize at the API boundary because clients cannot be trusted.
  const validation = sanitizeAndValidateTastingSession(req.body);
  if (!validation.success) {
    res.status(400).json({ message: validation.message });
    return;
  }

  const tastingSession = await saveTastingSession(validation.data);

  res.status(201).json(tastingSession);
});

export default router;
