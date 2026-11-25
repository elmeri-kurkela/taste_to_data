// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import type { TastingSessionResult } from "../types/tastingSessionResult"
import { ResultsPage } from "./Results"

vi.mock("../components/RadarChart", () => ({
  default: ({ sessions }: { sessions: TastingSessionResult[] }) => (
    <div data-testid="radar-sessions">
      {sessions.map((session) => session.session_id).join(",")}
    </div>
  ),
}))

vi.mock("../components/PieChart", () => ({
  default: ({ sessions }: { sessions: TastingSessionResult[] }) => (
    <div data-testid="pie-sessions">
      {sessions.map((session) => session.session_id).join(",")}
    </div>
  ),
}))

vi.mock("../components/BarChart", () => ({
  default: ({ sessions }: { sessions: TastingSessionResult[] }) => (
    <div data-testid="bar-sessions">
      {sessions.map((session) => session.session_id).join(",")}
    </div>
  ),
}))

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function makeSession(
  sessionId: number,
  date: string,
  glass: string,
): TastingSessionResult {
  return {
    session_id: sessionId,
    session_code: date.replaceAll("-", ""),
    taster_name: `P${sessionId}`,
    glass,
    date_record: `${date}T00:00:00.000Z`,
    appearance: { clarity: 3, beer_head: 4 },
    flavor: {
      maltiness: 4,
      hop_aroma: 6,
      richness: 8,
      fruitiness: 2,
      sweetness: 6,
      bitterness: 8,
    },
    overall: { overall_tasting: 7 },
    detailed_des: { citrus: true },
  }
}

describe("ResultsPage filters", () => {
  it("filters every chart by date and glass and restores all sessions", async () => {
    const sessions = [
      makeSession(1, "2026-11-10", "1"),
      makeSession(2, "2026-11-10", "B"),
      makeSession(3, "2026-11-11", "A"),
    ]
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => sessions,
      }),
    )

    render(<ResultsPage />)

    expect((await screen.findByTestId("radar-sessions")).textContent).toBe(
      "1,2,3",
    )
    expect(screen.getByTestId("pie-sessions").textContent).toBe("1,2,3")
    expect(screen.getByTestId("bar-sessions").textContent).toBe("1,2,3")

    fireEvent.change(screen.getByLabelText("Maistelun päivämäärä"), {
      target: { value: "2026-11-10" },
    })

    expect(screen.getByTestId("radar-sessions").textContent).toBe("1,2")
    expect(screen.getByTestId("pie-sessions").textContent).toBe("1,2")
    expect(screen.getByTestId("bar-sessions").textContent).toBe("1,2")

    fireEvent.change(screen.getByLabelText("Lasi"), {
      target: { value: "A" },
    })

    expect(screen.getByTestId("radar-sessions").textContent).toBe("1")
    expect(screen.getByTestId("pie-sessions").textContent).toBe("1")
    expect(screen.getByTestId("bar-sessions").textContent).toBe("1")

    fireEvent.change(screen.getByLabelText("Lasi"), {
      target: { value: "" },
    })
    expect(screen.getByTestId("radar-sessions").textContent).toBe("1,2")

    fireEvent.click(screen.getByRole("button", { name: "Kaikki päivämäärät" }))

    expect(screen.getByTestId("radar-sessions").textContent).toBe("1,2,3")
    expect(screen.getByTestId("pie-sessions").textContent).toBe("1,2,3")
    expect(screen.getByTestId("bar-sessions").textContent).toBe("1,2,3")
  })
})
