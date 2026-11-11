// @vitest-environment jsdom

import { ChakraProvider } from "@chakra-ui/react"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vitest"
import theme from "../../theme"
import { CheckboxComponent } from "./Checkbox"
import { CustomButton } from "./CustomButton"
import RadioSelector from "./RadioSelector"
import { TextField } from "./TextField"

afterEach(cleanup)

function renderWithChakra(element: React.ReactNode) {
  return render(<ChakraProvider theme={theme}>{element}</ChakraProvider>)
}

describe("shared UI controls", () => {
  it("associates the text field label and reports entered values", () => {
    const onChange = vi.fn()
    renderWithChakra(
      <TextField
        text="Taster ID"
        placeholder="Enter your taster ID"
        value=""
        onChange={onChange}
      />,
    )

    const input = screen.getByRole("textbox", { name: "Taster ID" })
    expect(input.getAttribute("placeholder")).toBe("Enter your taster ID")
    fireEvent.change(input, { target: { value: "P7" } })
    expect(onChange).toHaveBeenCalledWith("P7")
  })

  it("exposes a labeled checkbox and reports its checked state", async () => {
    const onChange = vi.fn()
    renderWithChakra(
      <CheckboxComponent text="Citrus" isChecked={false} onChange={onChange} />,
    )

    const checkbox = screen.getByRole("checkbox", { name: "Citrus" })
    expect((checkbox as HTMLInputElement).checked).toBe(false)
    await userEvent.setup().click(checkbox)
    expect(onChange).toHaveBeenCalledWith(true)
  })

  it("labels radio options and reports the selected option", async () => {
    const onChange = vi.fn()
    renderWithChakra(
      <RadioSelector options={["A", "B", "C"]} value="A" onChange={onChange} />,
    )

    const selectedOption = screen.getByLabelText("A") as HTMLInputElement
    expect(selectedOption.checked).toBe(true)
    await userEvent.setup().click(screen.getByText("B"))
    expect(onChange).toHaveBeenCalledWith("B")
  })

  it("renders its button label and invokes the click handler", async () => {
    const onClick = vi.fn()
    renderWithChakra(<CustomButton text="Submit" onClick={onClick} />)

    await userEvent.setup().click(screen.getByRole("button", { name: "Submit" }))
    expect(onClick).toHaveBeenCalledOnce()
  })
})
