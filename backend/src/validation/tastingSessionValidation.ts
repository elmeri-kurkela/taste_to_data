import type {
  CreateTastingSessionInput,
} from "../types/tastingSession.js"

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

// The route uses this result to stop invalid requests before they reach Prisma.
type ValidationResult =
  | { success: true; data: CreateTastingSessionInput }
  | { success: false; message: string }

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null
}

function isRating(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 1 &&
    value <= 10
  )
}

function isAppearanceRating(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 1 &&
    value <= 5
  )
}

function isOptionalId(value: unknown): value is number | undefined {
  return (
    value === undefined ||
    (typeof value === "number" && Number.isInteger(value) && value > 0)
  )
}

// Request data is unknown at runtime, even when the frontend has TypeScript types.
export function sanitizeAndValidateTastingSession(
  value: unknown,
): ValidationResult {
  if (!isRecord(value)) {
    return { success: false, message: "Request body must be an object." }
  }

  // Store a trimmed, whitespace-normalized name rather than the raw input.
  const tasterName =
    typeof value.tasterName === "string"
      ? value.tasterName.trim().replace(/\s+/g, " ")
      : ""

  if (tasterName.length === 0 || tasterName.length > 100) {
    return {
      success: false,
      message: "Taster ID must contain between 1 and 100 characters.",
    }
  }

  // Glass labels are assigned by the user and must match the database format.
  if (
    typeof value.glass !== "string" ||
    !/^[A-L]$/.test(value.glass)
  ) {
    return { success: false, message: "Glass must be a letter from A to L." }
  }

  const appearance = value.appearance
  if (!isRecord(appearance)) {
    return { success: false, message: "Appearance values are required." }
  }

  // Appearance uses a 1-5 scale, while flavor ratings use a 1-10 scale.
  if (
    !isAppearanceRating(appearance.clarity) ||
    !isAppearanceRating(appearance.beerHead)
  ) {
    return {
      success: false,
      message: "Appearance values must be whole numbers from 1 to 5.",
    }
  }

  const flavor = value.flavor
  if (!isRecord(flavor)) {
    return { success: false, message: "Flavor values are required." }
  }

  const flavorFields = [
    "maltiness",
    "hopAroma",
    "richness",
    "fruitiness",
    "sweetness",
    "bitterness",
  ] as const

  if (!flavorFields.every((field) => isRating(flavor[field]))) {
    return {
      success: false,
      message: "Flavor values must be whole numbers from 1 to 10.",
    }
  }

  const clarity = appearance.clarity
  const beerHead = appearance.beerHead
  const maltiness = flavor.maltiness
  const hopAroma = flavor.hopAroma
  const richness = flavor.richness
  const fruitiness = flavor.fruitiness
  const sweetness = flavor.sweetness
  const bitterness = flavor.bitterness

  if (
    !isAppearanceRating(clarity) ||
    !isAppearanceRating(beerHead) ||
    !isRating(maltiness) ||
    !isRating(hopAroma) ||
    !isRating(richness) ||
    !isRating(fruitiness) ||
    !isRating(sweetness) ||
    !isRating(bitterness)
  ) {
    return {
      success: false,
      message: "Tasting ratings are invalid.",
    }
  }

  const detailedDescription = value.detailedDescription
  if (!isRecord(detailedDescription)) {
    return {
      success: false,
      message: "Detailed description values are required.",
    }
  }

  // Every checkbox must be a real boolean; strings such as "false" are rejected.
  if (
    !checkboxFields.every(
      (field) => typeof detailedDescription[field] === "boolean",
    )
  ) {
    return {
      success: false,
      message: "Each detailed description value must be boolean.",
    }
  }

  // Beer and batch are assigned later by an administrator, so these IDs are optional.
  if (
    value.overall !== undefined &&
    (!isRecord(value.overall) || !isRating(value.overall.overallTasting))
  ) {
    // Build a new object so unknown request fields never reach the database layer.
    return {
      success: false,
      message: "Overall tasting must be a whole number from 1 to 10.",
    }
  }

  const overallTasting =
    isRecord(value.overall) && isRating(value.overall.overallTasting)
      ? value.overall.overallTasting
      : undefined

  if (!isOptionalId(value.batchId) || !isOptionalId(value.beerId)) {
    return {
      success: false,
      message: "Batch and beer IDs must be positive integers.",
    }
  }

  return {
    success: true,
    data: {
      tasterName,
      glass: value.glass,
      batchId: value.batchId,
      beerId: value.beerId,
      appearance: {
        clarity,
        beerHead,
      },
      flavor: {
        maltiness,
        hopAroma,
        richness,
        fruitiness,
        sweetness,
        bitterness,
      },
      ...(overallTasting === undefined
        ? {}
        : { overall: { overallTasting } }),
      detailedDescription: Object.fromEntries(
        checkboxFields.map((field) => [
          field,
          detailedDescription[field],
        ]),
      ) as CreateTastingSessionInput["detailedDescription"],
    },
  }
}
