import type { Request, Response } from "express"
import { beforeEach, describe, expect, it, vi } from "vitest"
import { logger } from "../lib/logger.js"
import { errorHandler } from "./errorHandler.js"

vi.mock("../lib/logger.js", () => ({
  logger: { error: vi.fn() },
}))

function makeRequest(id = "request-123") {
  return { id } as Request
}

function makeResponse(headersSent = false) {
  return {
    headersSent,
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
  } as unknown as Response & {
    status: ReturnType<typeof vi.fn>
    json: ReturnType<typeof vi.fn>
  }
}

describe("errorHandler", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("uses a valid statusCode, returns a safe client message, and includes the request ID", () => {
    const request = makeRequest()
    const response = makeResponse()
    const next = vi.fn()

    errorHandler(
      { statusCode: 422, status: 400, message: "private input detail" },
      request,
      response,
      next,
    )

    expect(response.status).toHaveBeenCalledWith(422)
    expect(response.json).toHaveBeenCalledWith({
      message: "Invalid request.",
      requestId: "request-123",
    })
    expect(logger.error).not.toHaveBeenCalled()
    expect(next).not.toHaveBeenCalled()
  })

  it("uses status as a fallback and returns the same safe client message", () => {
    const response = makeResponse()

    errorHandler(
      { status: 401, message: "secret" },
      makeRequest("request-401"),
      response,
      vi.fn(),
    )

    expect(response.status).toHaveBeenCalledWith(401)
    expect(response.json).toHaveBeenCalledWith({
      message: "Invalid request.",
      requestId: "request-401",
    })
  })

  it.each([
    { status: 399 },
    { status: 600 },
    { status: "500" },
    null,
    "unexpected error",
  ])("defaults invalid statuses to 500 safely", (error) => {
    const response = makeResponse()

    errorHandler(error, makeRequest("request-500"), response, vi.fn())

    expect(response.status).toHaveBeenCalledWith(500)
    expect(response.json).toHaveBeenCalledWith({
      message: "Internal server error.",
      requestId: "request-500",
    })
    expect(logger.error).toHaveBeenCalledOnce()
    const loggedError = vi.mocked(logger.error).mock.calls[0]?.[0] as {
      err?: Error
    }
    expect(loggedError.err).toBeInstanceOf(Error)
  })

  it("does not expose internal server error details and logs the original error", () => {
    const response = makeResponse()
    const error = new Error("database password must not leak")

    errorHandler(error, makeRequest("request-db"), response, vi.fn())

    expect(response.status).toHaveBeenCalledWith(500)
    expect(response.json).toHaveBeenCalledWith({
      message: "Internal server error.",
      requestId: "request-db",
    })
    expect(JSON.stringify(response.json.mock.calls[0]?.[0])).not.toContain(
      "database password",
    )
    expect(logger.error).toHaveBeenCalledWith(
      { err: error, requestId: "request-db", statusCode: 500 },
      "Unhandled request error",
    )
  })

  it("forwards errors when response headers have already been sent", () => {
    const response = makeResponse(true)
    const next = vi.fn()
    const error = new Error("write failed")

    errorHandler(error, makeRequest(), response, next)

    expect(next).toHaveBeenCalledWith(error)
    expect(response.status).not.toHaveBeenCalled()
    expect(response.json).not.toHaveBeenCalled()
    expect(logger.error).not.toHaveBeenCalled()
  })
})
