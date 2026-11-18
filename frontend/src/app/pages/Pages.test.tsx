// @vitest-environment jsdom

import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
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
  RadioSelectorList: ({
    values,
    onChange,
    fieldsToShow,
  }: {
    values: Record<string, string>
    onChange: (values: Record<string, string>) => void
    fieldsToShow?: readonly string[]
  }) => (
    <div>
      <div>Flavor ratings</div>
      {fieldsToShow?.map((field) => (
        <div key={field}>
          <span>{field}</span>
          <button
            onClick={() => onChange({ ...values, [field]: "8" })}
          >
            Set {field}
          </button>
          <span>{values[field]}</span>
        </div>
      ))}
    </div>
  ),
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
}))

vi.mock("../features/tasting/CheckboxList", () => ({
  CheckboxList: ({
    initialValues,
    onChange,
  }: {
    initialValues: { citrus: boolean }
    onChange: (values: { citrus: boolean }) => void
  }) => (
    <div>
      <div>Detailed checkboxes</div>
      <span>{initialValues.citrus ? "Citrus selected" : "Citrus not selected"}</span>
      <button onClick={() => onChange({ citrus: true })}>Select citrus</button>
    </div>
  ),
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

    fireEvent.click(screen.getAllByRole("button", { name: "4" })[0])
    fireEvent.click(screen.getAllByRole("button", { name: "2" })[1])

    const assign = installLocationSpy()
    fireEvent.click(screen.getByRole("button", { name: "Takaisin" }))
    fireEvent.click(screen.getByRole("button", { name: "Seuraava" }))

    expect(assign.mock.calls).toEqual([
      ["/tasterinformation"],
      ["/flavordescription"],
    ])
    expect(sessionStorage.getItem("tasting.clarity")).toBe("4")
    expect(sessionStorage.getItem("tasting.foam")).toBe("2")
  })

  it("restores saved appearance ratings", () => {
    sessionStorage.setItem("tasting.clarity", "5")
    sessionStorage.setItem("tasting.foam", "3")

    render(<AppearancePage />)

    expect(screen.getAllByRole("button", { name: "5" })[0].getAttribute("aria-pressed"))
      .toBe("true")
    expect(screen.getAllByRole("button", { name: "3" })[1].getAttribute("aria-pressed"))
      .toBe("true")
  })

  it("renders flavor description and navigates in both directions", () => {
    render(<FlavorDescriptionPage />)
    expect(screen.getByText("Flavor ratings")).toBeTruthy()
    expect(screen.getByText("maltiness")).toBeTruthy()
    expect(screen.queryByText("glass")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Set maltiness" }))

    const assign = installLocationSpy()
    fireEvent.click(screen.getByRole("button", { name: "Takaisin" }))
    fireEvent.click(screen.getByRole("button", { name: "Seuraava" }))

    expect(assign.mock.calls).toEqual([
      ["/appearance"],
      ["/detaileddescription"],
    ])
    expect(sessionStorage.getItem("tasting.maltiness")).toBe("8")
  })

  it("restores saved flavor ratings", () => {
    sessionStorage.setItem("tasting.hopAroma", "9")

    render(<FlavorDescriptionPage />)

    expect(screen.getByText("9")).toBeTruthy()
  })

  it("renders detailed description and navigates back", () => {
    render(<DetailedDescriptionPage />)
    expect(screen.getByText("Detailed checkboxes")).toBeTruthy()

    const assign = installLocationSpy()
    fireEvent.click(screen.getByRole("button", { name: "Takaisin" }))

    expect(assign).toHaveBeenCalledWith("/flavordescription")
  })

  it("submits the complete saved tasting session and clears its draft", async () => {
    const draft = {
      "tasting.tasterName": "P7",
      "tasting.glass": "B",
      "tasting.clarity": "4",
      "tasting.foam": "2",
      "tasting.maltiness": "3",
      "tasting.hopAroma": "7",
      "tasting.body": "8",
      "tasting.fruitiness": "6",
      "tasting.sweetness": "5",
      "tasting.bitterness": "9",
      "tasting.overallScore": "5",
    }
    Object.entries(draft).forEach(([key, value]) =>
      sessionStorage.setItem(key, value),
    )
    const detailedDescription = {
      citrus: true,
      alcoholicFuselNotes: false,
      solventLike: false,
      floral: false,
      currantLike: false,
      caramelly: false,
      grassy: false,
      tallowFattyAcid: false,
      diacetyl: false,
      tartButyricAcid: false,
      medicinalPhenolic: false,
      sewageLike: false,
      hydrogenSulfide: false,
      sulfurous: false,
      cookedVegetables: false,
      oniony: false,
      grainyNotes: false,
      wort: false,
      burntToasted: false,
      oxidized: false,
      acetaldehyde: false,
      vanilla: false,
      roughRawBitter: false,
      musty: false,
      astringency: false,
      metallic: false,
      lightStruck: false,
      sour: false,
      vinegary: false,
      cheesyIsovalericAcid: false,
    }
    sessionStorage.setItem(
      "tasting.detailedDescription",
      JSON.stringify(detailedDescription),
    )
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ session_code: "TS123" }),
    })
    vi.stubGlobal("fetch", fetchMock)

    render(<DetailedDescriptionPage />)
    expect(screen.getByText("Citrus selected")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Lähetä" }))

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/tasting-sessions",
        expect.objectContaining({
          method: "POST",
          body: JSON.stringify({
            tasterName: "P7",
            glass: "B",
            appearance: { clarity: 4, beerHead: 2 },
            flavor: {
              maltiness: 3,
              hopAroma: 7,
              richness: 8,
              fruitiness: 6,
              sweetness: 5,
              bitterness: 9,
            },
            overall: { overallTasting: 5 },
            detailedDescription,
          }),
        }),
      )
    })
    expect(await screen.findByText("Tasting session TS123 saved.")).toBeTruthy()
    expect(sessionStorage.getItem("tasting.tasterName")).toBeNull()
  })
})
