// @vitest-environment jsdom

import { cleanup, render, screen, waitFor } from "@testing-library/react"
import type { CheckboxValues } from "./checkboxValues"
import userEvent from "@testing-library/user-event"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { TastingForm } from "./TastingForm"

vi.mock("../../ui/CustomButton", () => ({
  CustomButton: ({ text, onClick }: { text: string; onClick?: () => void }) => (
    <button type="button" onClick={onClick}>
      {text}
    </button>
  ),
}))

vi.mock("../../ui/TextField", () => ({
  TextField: ({
    text,
    value,
    onChange,
  }: {
    text: string
    value?: string
    onChange?: (value: string) => void
  }) => (
    <label>
      {text}
      <input
        aria-label={text}
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
      />
    </label>
  ),
}))

vi.mock("../../ui/RadioSelectorList", () => ({
  initialRadioValues: {
    glass: "A",
    clarity: "1",
    foam: "1",
    maltiness: "1",
    hopAroma: "1",
    body: "1",
    fruitiness: "1",
    sweetness: "1",
    bitterness: "1",
  },
  RadioSelectorList: () => null,
}))

vi.mock("./CheckboxList", () => ({
  CheckboxList: ({
    onChange,
  }: {
    onChange?: (values: CheckboxValues) => void
  }) => (
    <label>
      Citrus
      <input
        aria-label="Citrus"
        type="checkbox"
        onChange={(event) =>
          onChange?.({ citrus: event.target.checked } as CheckboxValues)
        }
      />
    </label>
  ),
}))

const mockedFetch = vi.fn<typeof fetch>()

function renderTastingForm() {
  return render(<TastingForm />)
}

function createResponse(payload: unknown, ok = true): Response {
  return {
    ok,
    json: vi.fn().mockResolvedValue(payload),
  } as unknown as Response
}

async function enterTasterId(value: string) {
  await userEvent.setup().type(
    screen.getByRole("textbox", { name: "Taster ID" }),
    value,
  )
}

describe("TastingForm", () => {
  beforeEach(() => {
    mockedFetch.mockReset()
    vi.stubGlobal("fetch", mockedFetch)
  })

  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it.each(["P0", "P100", "P1x", "", "P"])(
    "rejects invalid taster ID %j without sending a request",
    async (tasterId) => {
      renderTastingForm()
      if (tasterId) await enterTasterId(tasterId)
      await userEvent
        .setup()
        .click(screen.getByRole("button", { name: "Submit" }))

      expect(screen.getByRole("status").textContent).toContain(
        "Taster ID must be P1 - P99.",
      )
      expect(mockedFetch).not.toHaveBeenCalled()
    },
  )

  it.each(["p1", " P99 "])(
    "normalizes valid taster ID %j before submission",
    async (tasterId) => {
      mockedFetch.mockResolvedValue(createResponse({ session_code: "11112026" }))
      renderTastingForm()
      await enterTasterId(tasterId)
      await userEvent
        .setup()
        .click(screen.getByRole("button", { name: "Submit" }))

      await screen.findByRole("status")

      const request = mockedFetch.mock.calls[0]?.[1]
      expect(request).toBeDefined()
      expect(JSON.parse(String(request?.body)).tasterName).toBe(
        tasterId.trim().toUpperCase(),
      )
    },
  )

  it("sends the expected request payload, including numeric ratings and checkbox state", async () => {
    mockedFetch.mockResolvedValue(createResponse({ session_code: "11112026" }))
    renderTastingForm()
    const user = userEvent.setup()
    await user.type(screen.getByRole("textbox", { name: "Taster ID" }), "p12")
    await user.click(screen.getByRole("checkbox", { name: "Citrus" }))
    await user.click(screen.getByRole("button", { name: "Submit" }))

    await screen.findByText("Tasting session 11112026 saved.")

    expect(mockedFetch).toHaveBeenCalledOnce()
    const [url, options] = mockedFetch.mock.calls[0]!
    expect(url).toBe("/api/tasting-sessions")
    expect(options).toMatchObject({
      method: "POST",
      headers: { "Content-Type": "application/json" },
    })
    expect(JSON.parse(String(options?.body))).toEqual({
      tasterName: "P12",
      glass: "A",
      appearance: { clarity: 1, beerHead: 1 },
      flavor: {
        maltiness: 1,
        hopAroma: 1,
        richness: 1,
        fruitiness: 1,
        sweetness: 1,
        bitterness: 1,
      },
        detailedDescription: expect.objectContaining({ citrus: true }),
    })
  })

  it("shows the server's error message when the request fails", async () => {
    mockedFetch.mockResolvedValue(
      createResponse({ message: "Taster ID already exists." }, false),
    )
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {})
    renderTastingForm()
    await enterTasterId("P1")
    await userEvent.setup().click(screen.getByRole("button", { name: "Submit" }))

    expect((await screen.findByRole("status")).textContent).toContain(
      "Taster ID already exists.",
    )
    expect(consoleError).toHaveBeenCalledOnce()
  })

  it("uses a fallback message for an error response with invalid JSON", async () => {
    mockedFetch.mockResolvedValue({
      ok: false,
      json: vi.fn().mockRejectedValue(new Error("invalid JSON")),
    } as unknown as Response)
    vi.spyOn(console, "error").mockImplementation(() => {})
    renderTastingForm()
    await enterTasterId("P2")
    await userEvent
      .setup()
      .click(screen.getByRole("button", { name: "Submit" }))

    expect((await screen.findByRole("status")).textContent).toContain(
      "The tasting session could not be saved.",
    )
  })

  it("reports malformed success responses that omit a session code", async () => {
    mockedFetch.mockResolvedValue(createResponse({ saved: true }))
    vi.spyOn(console, "error").mockImplementation(() => {})
    renderTastingForm()
    await enterTasterId("P3")
    await userEvent
      .setup()
      .click(screen.getByRole("button", { name: "Submit" }))

    expect((await screen.findByRole("status")).textContent).toContain(
      "The session may have been saved, but the server returned an invalid session code.",
    )
  })

  it("reports malformed success JSON separately", async () => {
    mockedFetch.mockResolvedValue({
      ok: true,
      json: vi.fn().mockRejectedValue(new Error("invalid JSON")),
    } as unknown as Response)
    vi.spyOn(console, "error").mockImplementation(() => {})
    renderTastingForm()
    await enterTasterId("P4")
    await userEvent
      .setup()
      .click(screen.getByRole("button", { name: "Submit" }))

    expect((await screen.findByRole("status")).textContent).toContain(
      "The session may have been saved, but the server returned an invalid response.",
    )
  })

  it("prevents a second submission while the first request is pending", async () => {
    let resolveResponse!: (response: Response) => void
    const pendingResponse = new Promise<Response>((resolve) => {
      resolveResponse = resolve
    })
    mockedFetch.mockReturnValue(pendingResponse)
    renderTastingForm()
    const user = userEvent.setup()
    await user.type(screen.getByRole("textbox", { name: "Taster ID" }), "P5")
    const submitButton = screen.getByRole("button", { name: "Submit" })

    await user.click(submitButton)
    await user.click(submitButton)

    expect(mockedFetch).toHaveBeenCalledOnce()
    expect(screen.getByRole("button", { name: "Saving..." }).textContent).toBe(
      "Saving...",
    )

    resolveResponse(createResponse({ session_code: "11112026" }))
    await screen.findByText("Tasting session 11112026 saved.")
    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Submit" })).toBeTruthy()
    })
  })

  it("shows a readable error for a network failure", async () => {
    mockedFetch.mockRejectedValue(new Error("network unavailable"))
    vi.spyOn(console, "error").mockImplementation(() => {})
    renderTastingForm()
    await enterTasterId("P6")
    await userEvent.setup().click(screen.getByRole("button", { name: "Submit" }))

    expect((await screen.findByRole("status")).textContent).toContain(
      "network unavailable",
    )
  })
})
