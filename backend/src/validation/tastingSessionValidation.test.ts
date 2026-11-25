import { describe, expect, it } from "vitest"
import { sanitizeAndValidateTastingSession } from "./tastingSessionValidation.js"

const checkboxFields = [
  "alcoholicFuselNotes",
  "solventLike",
  "floral",
  "currantLike",
  "caramelly",
  "grassy",
  "tallowFattyAcid",
  "diacetyl",
  "tartButyricAcid",
  "medicinalPhenolic",
  "sewageLike",
  "hydrogenSulfide",
  "sulfurous",
  "cookedVegetables",
  "oniony",
  "grainyNotes",
  "wort",
  "burntToasted",
  "oxidized",
  "citrus",
  "acetaldehyde",
  "vanilla",
  "roughRawBitter",
  "musty",
  "astringency",
  "metallic",
  "lightStruck",
  "sour",
  "vinegary",
  "cheesyIsovalericAcid",
] as const

function makeValidInput(): Record<string, unknown> {
  return {
    tasterName: "P1",
    glass: "A",
    appearance: { clarity: 1, beerHead: 5 },
    flavor: {
      maltiness: 1,
      hopAroma: 10,
      richness: 5,
      fruitiness: 5,
      sweetness: 5,
      bitterness: 5,
    },
    detailedDescription: Object.fromEntries(
      checkboxFields.map((field) => [field, false]),
    ),
  }
}

function setNestedValue(
  input: Record<string, unknown>,
  parent: string,
  key: string,
  value: unknown,
) {
  const nestedValue = input[parent]
  if (
    typeof nestedValue !== "object" ||
    nestedValue === null ||
    Array.isArray(nestedValue)
  ) {
    throw new Error(`Expected ${parent} to be an object`)
  }

  ;(nestedValue as Record<string, unknown>)[key] = value
}

function expectInvalid(input: unknown) {
  const result = sanitizeAndValidateTastingSession(input)
  expect(result.success).toBe(false)
  if (result.success) {
    throw new Error("Expected the tasting session to be invalid")
  }
  expect(result.message).toEqual(expect.any(String))
}

describe("sanitizeAndValidateTastingSession", () => {
  it("accepts valid data, normalizes the taster name, and strips unknown fields", () => {
    const input = makeValidInput()
    input.tasterName = "  P1\n  Group  "
    input.unexpected = "ignored"
    setNestedValue(input, "appearance", "unexpected", 123)
    setNestedValue(input, "flavor", "unexpected", 123)
    setNestedValue(input, "detailedDescription", "unexpected", true)

    const result = sanitizeAndValidateTastingSession(input)

    expect(result.success).toBe(true)
    if (!result.success) return

    expect(result.data).toEqual({
      tasterName: "P1 Group",
      glass: "A",
      batchId: undefined,
      beerId: undefined,
      appearance: { clarity: 1, beerHead: 5 },
      flavor: {
        maltiness: 1,
        hopAroma: 10,
        richness: 5,
        fruitiness: 5,
        sweetness: 5,
        bitterness: 5,
      },
      detailedDescription: Object.fromEntries(
        checkboxFields.map((field) => [field, false]),
      ),
    })
  })

  it("rejects non-object bodies and empty or overlong taster names", () => {
    expectInvalid(null)
    expectInvalid(undefined)
    expectInvalid("P1")

    const blankName = makeValidInput()
    blankName.tasterName = " \t\n "
    expectInvalid(blankName)

    const overlongName = makeValidInput()
    overlongName.tasterName = "x".repeat(101)
    expectInvalid(overlongName)
  })

  it("accepts taster names at the 100-character limit", () => {
    const input = makeValidInput()
    input.tasterName = "x".repeat(100)

    const result = sanitizeAndValidateTastingSession(input)

    expect(result.success).toBe(true)
    if (!result.success) return
    expect(result.data.tasterName).toHaveLength(100)
  })

  it("rejects missing or invalid glass labels", () => {
    for (const glass of [undefined, "", "a", "M", "AA", 1]) {
      const input = makeValidInput()
      input.glass = glass
      expectInvalid(input)
    }
  })

  it("requires appearance values to be whole numbers from 1 through 5", () => {
    for (const key of ["clarity", "beerHead"]) {
      for (const rating of [0, 6, 1.5, "1", null]) {
        const input = makeValidInput()
        setNestedValue(input, "appearance", key, rating)
        expectInvalid(input)
      }
    }

    for (const key of ["clarity", "beerHead"]) {
      for (const rating of [1, 5]) {
        const input = makeValidInput()
        setNestedValue(input, "appearance", key, rating)
        const result = sanitizeAndValidateTastingSession(input)
        expect(result.success).toBe(true)
      }
    }
  })

  it("requires every flavor rating to be a whole number from 1 through 10", () => {
    const flavorFields = [
      "maltiness",
      "hopAroma",
      "richness",
      "fruitiness",
      "sweetness",
      "bitterness",
    ]

    for (const key of flavorFields) {
      for (const rating of [0, 11, 1.5, "1", null]) {
        const input = makeValidInput()
        setNestedValue(input, "flavor", key, rating)
        expectInvalid(input)
      }

      for (const rating of [1, 10]) {
        const input = makeValidInput()
        setNestedValue(input, "flavor", key, rating)
        const result = sanitizeAndValidateTastingSession(input)
        expect(result.success).toBe(true)
      }
    }
  })

  it("rejects missing or malformed appearance, flavor, and description objects", () => {
    for (const key of ["appearance", "flavor", "detailedDescription"]) {
      for (const value of [undefined, null, [], "invalid"]) {
        const input = makeValidInput()
        input[key] = value
        expectInvalid(input)
      }
    }
  })

  it("requires every detailed description field to be a boolean", () => {
    for (const field of checkboxFields) {
      const input = makeValidInput()
      setNestedValue(input, "detailedDescription", field, "false")
      expectInvalid(input)
    }

    const input = makeValidInput()
    const description = input.detailedDescription as Record<string, unknown>
    delete description.citrus
    expectInvalid(input)

    const validInput = makeValidInput()
    setNestedValue(validInput, "detailedDescription", "citrus", true)
    const result = sanitizeAndValidateTastingSession(validInput)
    expect(result.success).toBe(true)
    if (!result.success) return
    expect(result.data.detailedDescription.citrus).toBe(true)
  })

  it("accepts an omitted overall rating and includes a valid optional rating", () => {
    const withoutOverall = sanitizeAndValidateTastingSession(makeValidInput())
    expect(withoutOverall.success).toBe(true)
    if (withoutOverall.success) {
      expect(withoutOverall.data).not.toHaveProperty("overall")
    }

    const withOverall = makeValidInput()
    withOverall.overall = { overallTasting: 10 }
    const result = sanitizeAndValidateTastingSession(withOverall)
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.overall).toEqual({ overallTasting: 10 })
    }
  })

  it("rejects malformed overall ratings", () => {
    for (const overall of [null, {}, { overallTasting: 0 }, { overallTasting: 11 }, { overallTasting: 2.5 }]) {
      const input = makeValidInput()
      input.overall = overall
      expectInvalid(input)
    }
  })

  it("accepts omitted or positive integer IDs and rejects invalid IDs", () => {
    const withIds = makeValidInput()
    withIds.batchId = 2
    withIds.beerId = 9
    const result = sanitizeAndValidateTastingSession(withIds)
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.batchId).toBe(2)
      expect(result.data.beerId).toBe(9)
    }

    for (const key of ["batchId", "beerId"]) {
      for (const id of [0, -1, 1.5, "1", null]) {
        const input = makeValidInput()
        input[key] = id
        expectInvalid(input)
      }
    }
  })
})
