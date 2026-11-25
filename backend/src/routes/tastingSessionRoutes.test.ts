import express from "express"
import type { Server } from "node:http"
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest"
import { errorHandler } from "../middleware/errorHandler.js"
import { tastingSessionLimiter } from "../middleware/tastingSessionLimiter.js"
import { saveTastingSession } from "../services/tastingSessionService.js"
import tastingSessionRoutes from "./tastingSessionRoutes.js"

vi.mock("../services/tastingSessionService.js", () => ({
  saveTastingSession: vi.fn(),
}))

vi.mock("../lib/logger.js", () => ({
  logger: { error: vi.fn(), info: vi.fn(), fatal: vi.fn() },
}))

const checkboxFields = [
  "alcoholicFuselNotes",
  "solventLike",
  "floral",
  "currantLike",
  "caramelly",
  "grassy",
  "tallowFattyAcid",
  "diacetyl",
  "tartButyricAcid",
  "medicinalPhenolic",
  "sewageLike",
  "hydrogenSulfide",
  "sulfurous",
  "cookedVegetables",
  "oniony",
  "grainyNotes",
  "wort",
  "burntToasted",
  "oxidized",
  "citrus",
  "acetaldehyde",
  "vanilla",
  "roughRawBitter",
  "musty",
  "astringency",
  "metallic",
  "lightStruck",
  "sour",
  "vinegary",
  "cheesyIsovalericAcid",
] as const

function makeValidBody(): Record<string, unknown> {
  return {
    tasterName: "P1",
    glass: "A",
    appearance: { clarity: 3, beerHead: 4 },
    flavor: {
      maltiness: 5,
      hopAroma: 6,
      richness: 7,
      fruitiness: 8,
      sweetness: 4,
      bitterness: 9,
    },
    detailedDescription: Object.fromEntries(
      checkboxFields.map((field) => [field, false]),
    ),
  }
}

let server: Server
let baseUrl: string

beforeAll(async () => {
  const app = express()
  app.use(express.json())
  app.use(tastingSessionRoutes)
  app.use(errorHandler)

  server = app.listen(0, "127.0.0.1")
  await new Promise<void>((resolve, reject) => {
    server.once("listening", resolve)
    server.once("error", reject)
  })

  const address = server.address()
  if (address === null || typeof address === "string") {
    throw new Error("Expected the test server to listen on a TCP port")
  }
  baseUrl = `http://127.0.0.1:${address.port}`
})

afterAll(async () => {
  if (server.listening) {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()))
    })
  }
})

beforeEach(async () => {
  await tastingSessionLimiter.resetKey("127.0.0.1")
  vi.mocked(saveTastingSession).mockReset()
})

async function postSession(body: unknown) {
  return fetch(baseUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })
}

describe("tasting-session route", () => {
  it("rate limits submissions without limiting results reads", async () => {
    vi.mocked(saveTastingSession).mockResolvedValue({
      session_id: 42,
      session_code: "11112026",
    } as never)

    const firstSubmission = await postSession(makeValidBody())
    const secondSubmission = await postSession(makeValidBody())
    const resultsRequest = await fetch(baseUrl)

    expect(firstSubmission.status).toBe(201)
    expect(secondSubmission.status).toBe(429)
    expect(await secondSubmission.json()).toEqual({
      message: "Too many tasting submissions. Please try again later.",
    })
    // The route requires authentication, so 401 confirms the GET reached it
    // instead of being rejected by the tasting-submission rate limit.
    expect(resultsRequest.status).toBe(401)
    expect(saveTastingSession).toHaveBeenCalledOnce()
  })

  it("returns 400 for invalid input without calling the persistence service", async () => {
    const body = makeValidBody()
    const flavor = body.flavor as Record<string, unknown>
    flavor.bitterness = 11

    const response = await postSession(body)

    expect(response.status).toBe(400)
    expect(await response.json()).toEqual({
      message: "Flavor values must be whole numbers from 1 to 10.",
    })
    expect(saveTastingSession).not.toHaveBeenCalled()
  })

  it("sanitizes valid input, calls the service, and responds with 201", async () => {
    const body = makeValidBody()
    body.tasterName = "  P1\n Taster  "
    body.unexpected = "discarded"
    const savedSession = { session_id: 42, session_code: "11112026" }
    vi.mocked(saveTastingSession).mockResolvedValue(savedSession as never)

    const response = await postSession(body)

    expect(response.status).toBe(201)
    expect(await response.json()).toEqual(savedSession)
    expect(saveTastingSession).toHaveBeenCalledOnce()
    expect(saveTastingSession).toHaveBeenCalledWith(
      expect.objectContaining({
        tasterName: "P1 Taster",
        glass: "A",
        appearance: { clarity: 3, beerHead: 4 },
        flavor: {
          maltiness: 5,
          hopAroma: 6,
          richness: 7,
          fruitiness: 8,
          sweetness: 4,
          bitterness: 9,
        },
      }),
    )
    expect(vi.mocked(saveTastingSession).mock.calls[0]?.[0]).not.toHaveProperty(
      "unexpected",
    )
  })

  it("passes service failures to the error handler", async () => {
    vi.mocked(saveTastingSession).mockRejectedValue(
      new Error("database connection details"),
    )

    const response = await postSession(makeValidBody())

    expect(response.status).toBe(500)
    const responseBody = await response.json()
    expect(responseBody).toMatchObject({
      message: "Internal server error.",
    })
    expect(JSON.stringify(responseBody)).not.toContain("database connection details")
  })
})
