import { Router } from "express"
import { saveTastingSession } from "../services/tastingSessionService.js"
import type { CreateTastingSessionInput } from "../types/tastingSession.js"

const router = Router()

router.post("/", async (req, res) => {
  try {
    const input = req.body as CreateTastingSessionInput
    if (!input.tasterName?.trim()) {
      res.status(400).json({
        message: "tasterName is required",
      })
      return
    }

    const tastingSession = await saveTastingSession(input)

    res.status(201).json(tastingSession)
  } catch (error) {
    console.error(error)

    res.status(500).json({
      message: "Failed to save tasting session",
    })
  }
})

export default router
