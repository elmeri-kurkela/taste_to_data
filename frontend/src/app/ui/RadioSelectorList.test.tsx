// @vitest-environment jsdom

import { cleanup, render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vitest"
import { RadioSelectorList } from "./RadioSelectorList"
import {
  initialRadioValues,
  type RadioValues,
} from "./RadioSelectorList.constants"
vi.mock("./RadioSelector", () => ({
  default: ({
    options,
    value,
    onChange,
  }: {
    options: readonly string[]
    value: string
    onChange: (value: string) => void
  }) => (
    <div role="radiogroup">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          role="radio"
          aria-checked={value === option}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  ),
}))

afterEach(cleanup)

function getField(label: string) {
  const field = screen.getByText(label).parentElement
  if (!field) throw new Error(`Missing field ${label}`)
  return field
}

describe("RadioSelectorList", () => {
  it("renders all nine groups with the expected glass and rating choices", () => {
    render(
      <RadioSelectorList values={initialRadioValues} onChange={vi.fn()} />,
    )

    expect(screen.getAllByRole("radiogroup")).toHaveLength(9)
    const glass = within(getField("Glass"))
    expect(glass.getAllByRole("radio")).toHaveLength(12)
    expect(glass.getByRole("radio", { name: "A" }).getAttribute("aria-checked")).toBe(
      "true",
    )
    expect(glass.getByRole("radio", { name: "L" })).toBeTruthy()

    const clarity = within(getField("Clarity"))
    expect(clarity.getAllByRole("radio")).toHaveLength(5)
    expect(clarity.getByRole("radio", { name: "1" }).getAttribute("aria-checked")).toBe(
      "true",
    )

    const maltiness = within(getField("Maltaisuus"))
    expect(maltiness.getAllByRole("radio")).toHaveLength(10)
    expect(maltiness.getByRole("radio", { name: "10" })).toBeTruthy()
  })

  it("passes changed selections with all sibling values preserved", async () => {
    const onChange = vi.fn<(values: RadioValues) => void>()
    const { rerender } = render(
      <RadioSelectorList values={initialRadioValues} onChange={onChange} />,
    )

    await userEvent
      .setup()
      .click(within(getField("Maltaisuus")).getByRole("radio", { name: "10" }))

    const updatedValues = { ...initialRadioValues, maltiness: "10" }
    expect(onChange).toHaveBeenCalledWith(updatedValues)

    rerender(
      <RadioSelectorList values={updatedValues} onChange={onChange} />,
    )
    expect(
      within(getField("Maltaisuus"))
        .getByRole("radio", { name: "10" })
        .getAttribute("aria-checked"),
    ).toBe("true")
  })

  it("can render only the flavor rating groups", () => {
    render(
      <RadioSelectorList
        values={initialRadioValues}
        onChange={vi.fn()}
        fieldsToShow={[
          "maltiness",
          "hopAroma",
          "body",
          "fruitiness",
          "sweetness",
          "bitterness",
        ]}
      />,
    )

    expect(screen.getAllByRole("radiogroup")).toHaveLength(6)
    expect(screen.queryByText("Glass")).toBeNull()
    expect(screen.queryByText("Clarity")).toBeNull()
    expect(screen.queryByText("Foam")).toBeNull()
    expect(screen.getByText("Maltaisuus")).toBeTruthy()
    expect(screen.getByText("Katkeruus")).toBeTruthy()
  })
})
