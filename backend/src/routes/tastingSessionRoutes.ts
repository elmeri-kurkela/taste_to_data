import { Router } from "express"
import { saveTastingSession } from "../services/tastingSessionService.js"
import { sanitizeAndValidateTastingSession } from "../validation/tastingSessionValidation.js"

const router = Router()

router.post("/", async (req, res) => {
  try {
    // Validate and sanitize at the API boundary because clients cannot be trusted.
    const validation = sanitizeAndValidateTastingSession(req.body)
    if (!validation.success) {
      res.status(400).json({ message: validation.message })
      return
    }

    const tastingSession = await saveTastingSession(validation.data)

    res.status(201).json(tastingSession)
  } catch (error) {
    console.error(error)

    res.status(500).json({
      message: "Failed to save tasting session",
    })
  }
})

export default router
