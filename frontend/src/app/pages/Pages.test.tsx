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
  TextField: ({
    text,
    placeholder,
    value,
    onChange,
  }: {
    text: string
    placeholder?: string
    value?: string
    onChange?: (value: string) => void
  }) => (
    <label>
      {text}
      <input
        aria-label={text}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
      />
    </label>
  ),
}))

vi.mock("../ui/RadioSelector", () => ({
  default: ({
    options,
    value,
    onChange,
  }: {
    options: readonly string[]
    value: string
    onChange: (value: string) => void
  }) => (
    <div>
      {options.map((option) => (
        <button
          key={option}
          aria-pressed={value === option}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  ),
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
  sessionStorage.clear()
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
  it("validates and saves taster information before navigating forward", () => {
    render(<TasterInformationPage />)
    expect(screen.getByText("Maistelulomake")).toBeTruthy()

    fireEvent.change(screen.getByRole("textbox", { name: "Maistaja" }), {
      target: { value: "p7" },
    })
    fireEvent.click(screen.getByRole("button", { name: "B" }))

    const assign = installLocationSpy()
    fireEvent.click(screen.getByRole("button", { name: "Seuraava" }))

    expect(assign).toHaveBeenCalledWith("/appearance")
    expect(sessionStorage.getItem("tasting.tasterName")).toBe("P7")
    expect(sessionStorage.getItem("tasting.glass")).toBe("B")
  })

  it("keeps the user on the page when the taster ID is invalid", () => {
    render(<TasterInformationPage />)

    const assign = installLocationSpy()
    fireEvent.click(screen.getByRole("button", { name: "Seuraava" }))

    expect(assign).not.toHaveBeenCalled()
    expect(screen.getByRole("alert").textContent).toBe(
      "Taster ID must be P1 - P99.",
    )
  })

  it("restores taster information saved from the previous visit", () => {
    sessionStorage.setItem("tasting.tasterName", "P8")
    sessionStorage.setItem("tasting.glass", "C")

    render(<TasterInformationPage />)

    expect(
      (screen.getByRole("textbox", { name: "Maistaja" }) as HTMLInputElement)
        .value,
    ).toBe("P8")
    expect(screen.getByRole("button", { name: "C" }).getAttribute("aria-pressed"))
      .toBe("true")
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
