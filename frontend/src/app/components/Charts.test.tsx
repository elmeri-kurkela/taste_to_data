// @vitest-environment jsdom

import type { ReactNode } from "react"
import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import TastingBarChart from "./BarChart"
import FlavourPieChart from "./PieChart"
import SpiderChart from "./RadarChart"
import type { TastingSessionResult } from "../types/tastingSessionResult"

vi.mock("recharts", () => {
  const chart = (testId: string) =>
    ({
      data,
      children,
    }: {
      data?: unknown
      children?: ReactNode
    }) => (
      <div data-testid={testId} data-chart-data={JSON.stringify(data ?? [])}>
        {children}
      </div>
    )

  return {
    Bar: () => null,
    BarChart: chart("bar-chart"),
    CartesianGrid: () => null,
    Cell: () => null,
    Legend: () => null,
    Pie: ({ data }: { data?: unknown }) => (
      <div data-testid="pie-data" data-chart-data={JSON.stringify(data ?? [])} />
    ),
    PieChart: ({ children }: { children?: ReactNode }) => <div>{children}</div>,
    PolarAngleAxis: () => null,
    PolarGrid: () => null,
    PolarRadiusAxis: () => null,
    Radar: () => null,
    RadarChart: chart("radar-chart"),
    ResponsiveContainer: ({ children }: { children?: ReactNode }) => (
      <div>{children}</div>
    ),
    Tooltip: () => null,
    XAxis: () => null,
    YAxis: () => null,
  }
})

afterEach(() => cleanup())

function makeSession(
  sessionId: number,
  tasterName: string,
  flavor: NonNullable<TastingSessionResult["flavor"]>,
  detailedDescription: Record<string, boolean | null>,
): TastingSessionResult {
  return {
    session_id: sessionId,
    session_code: "10112026",
    taster_name: tasterName,
    glass: "A",
    date_record: "2026-11-10T00:00:00.000Z",
    appearance: { clarity: 3, beer_head: 4 },
    flavor,
    overall: { overall_tasting: 7 },
    detailed_des: detailedDescription,
  }
}

const sessions = [
  makeSession(
    1,
    "P1",
    {
      maltiness: 4,
      hop_aroma: 6,
      richness: 8,
      fruitiness: 2,
      sweetness: 6,
      bitterness: 8,
    },
    { citrus: true, floral: false },
  ),
  makeSession(
    2,
    "P1",
    {
      maltiness: 6,
      hop_aroma: 8,
      richness: 6,
      fruitiness: 4,
      sweetness: 8,
      bitterness: 6,
    },
    { citrus: true, floral: true },
  ),
  makeSession(
    3,
    "P2",
    {
      maltiness: 2,
      hop_aroma: 4,
      richness: 4,
      fruitiness: 6,
      sweetness: 4,
      bitterness: 2,
    },
    { citrus: false, floral: false },
  ),
]

function chartData(testId: string) {
  const value = screen.getByTestId(testId).getAttribute("data-chart-data")
  if (value === null) throw new Error(`Missing chart data for ${testId}`)
  return JSON.parse(value) as unknown
}

describe("results charts", () => {
  it("renders radar and pie chart data from tasting sessions", () => {
    render(
      <>
        <SpiderChart sessions={sessions} />
        <FlavourPieChart sessions={sessions} />
      </>,
    )

    expect(chartData("radar-chart")).toEqual([
      { category: "Sweetness", value: 6 },
      { category: "Bitterness", value: 5.3 },
      { category: "Maltiness", value: 4 },
      { category: "Hop aroma", value: 6 },
      { category: "Richness", value: 6 },
      { category: "Fruitiness", value: 4 },
    ])
    expect(chartData("pie-data")).toEqual([
      { name: "citrus", value: 2, color: "#F5E40B" },
      { name: "floral", value: 1, color: "#f2ba40" },
    ])
  })

  it("renders foam and clarity for every entry, including repeat tasters", () => {
    render(<TastingBarChart sessions={sessions} />)

    expect(chartData("bar-chart")).toEqual([
      { taster: "P1 #1", foam: 4, clarity: 3 },
      { taster: "P1 #2", foam: 4, clarity: 3 },
      { taster: "P2 #1", foam: 4, clarity: 3 },
    ])
  })

  it("shows empty messages when chart data is unavailable", () => {
    const noFlavor = sessions.map((session) => ({ ...session, flavor: null }))
    const noAppearance = sessions.map((session) => ({
      ...session,
      appearance: null,
    }))
    const noDescriptors = sessions.map((session) => ({
      ...session,
      detailed_des: { citrus: false },
    }))

    render(
      <>
        <SpiderChart sessions={noFlavor} />
        <TastingBarChart sessions={noAppearance} />
        <FlavourPieChart sessions={noDescriptors} />
      </>,
    )

    expect(screen.getByText("No flavor ratings are available.")).toBeTruthy()
    expect(
      screen.getByText("No foam or clarity ratings are available."),
    ).toBeTruthy()
    expect(screen.getByText("No descriptors were selected.")).toBeTruthy()
  })
})
