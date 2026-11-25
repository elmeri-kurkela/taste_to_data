// @vitest-environment jsdom

import { cleanup, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vitest"
import { CheckboxList } from "./CheckboxList"
import { initialCheckboxValues, type CheckboxValues } from "./checkboxValues"

vi.mock("../../ui/Checkbox", () => ({
  CheckboxComponent: ({
    text,
    isChecked,
    onChange,
  }: {
    text: string
    isChecked: boolean
    onChange: (checked: boolean) => void
  }) => (
    <label>
      {text}
      <input
        type="checkbox"
        checked={isChecked}
        onChange={(event) => onChange(event.target.checked)}
      />
    </label>
  ),
}))

afterEach(cleanup)

describe("CheckboxList", () => {
  it("renders every checkbox unchecked and publishes the full initial state", async () => {
    const onChange = vi.fn<(values: CheckboxValues) => void>()
    render(<CheckboxList onChange={onChange} />)

    const checkboxes = screen.getAllByRole("checkbox")
    expect(checkboxes).toHaveLength(Object.keys(initialCheckboxValues).length)
    expect(checkboxes.every((checkbox) => !(checkbox as HTMLInputElement).checked)).toBe(
      true,
    )
    await waitFor(() => {
      expect(onChange).toHaveBeenLastCalledWith(initialCheckboxValues)
    })
  })

  it("updates only the selected description while publishing all checkbox values", async () => {
    const onChange = vi.fn<(values: CheckboxValues) => void>()
    render(<CheckboxList onChange={onChange} />)
    const user = userEvent.setup()

    await user.click(screen.getByRole("checkbox", { name: "Sitrus" }))

    await waitFor(() => {
      expect(onChange).toHaveBeenLastCalledWith({
        ...initialCheckboxValues,
        citrus: true,
      })
    })
    expect(
      (screen.getByRole("checkbox", { name: "Sitrus" }) as HTMLInputElement)
        .checked,
    ).toBe(true)
  })
})
