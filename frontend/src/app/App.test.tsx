// @vitest-environment jsdom

import type { ReactNode } from "react"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import App from "./App"
import { ErrorBoundary } from "./components/ErrorBoundary"

vi.mock("./components/layout/Layout", () => ({
  Layout: ({ children }: { children: ReactNode }) => (
    <div data-testid="layout">{children}</div>
  ),
}))

vi.mock("./pages/TasterInformation", () => ({
  TasterInformationPage: () => <div>Taster information page</div>,
}))

vi.mock("./pages/Appearance", () => ({
  AppearancePage: () => <div>Appearance page</div>,
}))

vi.mock("./pages/FlavorDescription", () => ({
  FlavorDescriptionPage: () => <div>Flavor description page</div>,
}))

vi.mock("./pages/DetailedDescription", () => ({
  DetailedDescriptionPage: () => <div>Detailed description page</div>,
}))

vi.mock("./pages/Results", () => ({
  ResultsPage: () => <div>Results page</div>,
}))

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  window.history.replaceState({}, "", "/")
  vi.restoreAllMocks()
})

describe("App", () => {
  it("shows taster information at the default path", () => {
    window.history.replaceState({}, "", "/")

    render(<App />)

    expect(screen.getByText("Taster information page")).toBeTruthy()
    expect(screen.queryByText("Results page")).toBeNull()
  })

  it("shows results at /results", () => {
    window.history.replaceState({}, "", "/results")

    render(<App />)

    expect(screen.getByText("Results page")).toBeTruthy()
    expect(screen.queryByText("Taster information page")).toBeNull()
  })

  it.each([
    ["/tasterinformation", "Taster information page"],
    ["/appearance", "Appearance page"],
    ["/flavordescription", "Flavor description page"],
    ["/detaileddescription", "Detailed description page"],
  ])("shows the matching page at %s", (path, pageText) => {
    window.history.replaceState({}, "", path)

    render(<App />)

    expect(screen.getByText(pageText)).toBeTruthy()
  })

  it("falls back to taster information for an unknown path", () => {
    window.history.replaceState({}, "", "/unknown")

    render(<App />)

    expect(screen.getByText("Taster information page")).toBeTruthy()
  })
})

describe("ErrorBoundary", () => {
  it("renders its children when no error occurs", () => {
    render(
      <ErrorBoundary>
        <p>Healthy content</p>
      </ErrorBoundary>,
    )

    expect(screen.getByText("Healthy content")).toBeTruthy()
    expect(screen.queryByRole("alert")).toBeNull()
  })

  it("shows the error fallback and reload button when a child throws", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {})
    const reload = vi.fn()

    function BrokenChild(): never {
      throw new Error("render failure")
    }

    render(
      <ErrorBoundary>
        <BrokenChild />
      </ErrorBoundary>,
    )

    const alert = screen.getByRole("alert")
    expect(alert.textContent).toContain("Something went wrong")
    expect(alert.textContent).toContain("The page could not be displayed")
    expect(consoleError).toHaveBeenCalled()

    const fakeWindow = Object.create(window) as Window
    Object.defineProperty(fakeWindow, "location", {
      value: { reload },
      configurable: true,
    })
    vi.stubGlobal("window", fakeWindow)

    fireEvent.click(screen.getByRole("button", { name: "Reload page" }))

    expect(reload).toHaveBeenCalledOnce()
  })
})
