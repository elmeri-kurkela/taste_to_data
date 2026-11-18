// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { AppearancePage } from "./Appearance"
import { DetailedDescriptionPage } from "./DetailedDescription"
import { FlavorDescriptionPage } from "./FlavorDescription"
import { TasterInformationPage } from "./TasterInformation"

vi.mock("../ui/CustomButton", () => ({
  CustomButton: ({ text, onClick }: { text: string; onClick?: () => void }) => (
    <button onClick={onClick}>{text}</button>
  ),
}))

vi.mock("../ui/TextField", () => ({
  TextField: () => <input aria-label="Text field" />,
}))

vi.mock("../ui/RadioSelector", () => ({
  default: () => <div>Radio selector</div>,
}))

vi.mock("../ui/RadioSelectorList", () => ({
  RadioSelectorList: () => <div>Flavor ratings</div>,
  initialRadioValues: {},
}))

vi.mock("../features/tasting/CheckboxList", () => ({
  CheckboxList: () => <div>Detailed checkboxes</div>,
}))

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function installLocationSpy() {
  const assign = vi.fn()
  const testWindow = Object.create(window) as Window
  Object.defineProperty(testWindow, "location", {
    value: { assign },
    configurable: true,
  })
  vi.stubGlobal("window", testWindow)
  return assign
}

describe("tasting form pages", () => {
  it("renders taster information and navigates forward", () => {
    render(<TasterInformationPage />)
    expect(screen.getByText("Maistelulomake")).toBeTruthy()

    const assign = installLocationSpy()
    fireEvent.click(screen.getByRole("button", { name: "Seuraava" }))

    expect(assign).toHaveBeenCalledWith("/appearance")
  })

  it("renders appearance and navigates in both directions", () => {
    render(<AppearancePage />)
    expect(screen.getByText("Kirkkaus")).toBeTruthy()

    const assign = installLocationSpy()
    fireEvent.click(screen.getByRole("button", { name: "Takaisin" }))
    fireEvent.click(screen.getByRole("button", { name: "Seuraava" }))

    expect(assign.mock.calls).toEqual([
      ["/tasterinformation"],
      ["/flavordescription"],
    ])
  })

  it("renders flavor description and navigates in both directions", () => {
    render(<FlavorDescriptionPage />)
    expect(screen.getByText("Flavor ratings")).toBeTruthy()

    const assign = installLocationSpy()
    fireEvent.click(screen.getByRole("button", { name: "Takaisin" }))
    fireEvent.click(screen.getByRole("button", { name: "Seuraava" }))

    expect(assign.mock.calls).toEqual([
      ["/appearance"],
      ["/detaileddescription"],
    ])
  })

  it("renders detailed description and navigates back", () => {
    render(<DetailedDescriptionPage />)
    expect(screen.getByText("Detailed checkboxes")).toBeTruthy()

    const assign = installLocationSpy()
    fireEvent.click(screen.getByRole("button", { name: "Takaisin" }))

    expect(assign).toHaveBeenCalledWith("/flavordescription")
  })
})
