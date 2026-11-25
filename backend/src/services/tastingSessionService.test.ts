import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { prisma } from "../lib/prisma.js"
import type { CreateTastingSessionInput } from "../types/tastingSession.js"
import { saveTastingSession } from "./tastingSessionService.js"

vi.mock("../lib/prisma.js", () => ({
  prisma: {
    tASTER: { findFirst: vi.fn(), create: vi.fn() },
    tASTING_SESSION: { create: vi.fn() },
  },
}))

function makeInput(): CreateTastingSessionInput {
  return {
    tasterName: "P1",
    glass: "A",
    appearance: { clarity: 2, beerHead: 4 },
    flavor: {
      maltiness: 1,
      hopAroma: 2,
      richness: 3,
      fruitiness: 4,
      sweetness: 5,
      bitterness: 6,
    },
    detailedDescription: {
      alcoholicFuselNotes: true,
      solventLike: false,
      floral: true,
      currantLike: false,
      caramelly: true,
      grassy: false,
      tallowFattyAcid: true,
      diacetyl: false,
      tartButyricAcid: true,
      medicinalPhenolic: false,
      sewageLike: true,
      hydrogenSulfide: false,
      sulfurous: true,
      cookedVegetables: false,
      oniony: true,
      grainyNotes: false,
      wort: true,
      burntToasted: false,
      oxidized: true,
      citrus: false,
      acetaldehyde: true,
      vanilla: false,
      roughRawBitter: true,
      musty: false,
      astringency: true,
      metallic: false,
      lightStruck: true,
      sour: false,
      vinegary: true,
      cheesyIsovalericAcid: false,
    },
  }
}

const includeRelations = {
  taster: true,
  batch: true,
  beer: true,
  appearance: true,
  flavor: true,
  overall: true,
  detailed_des: true,
}

describe("saveTastingSession", () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 10, 11, 12))
    vi.mocked(prisma.tASTER.findFirst).mockReset()
    vi.mocked(prisma.tASTER.create).mockReset()
    vi.mocked(prisma.tASTING_SESSION.create).mockReset()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it("reuses an existing taster and maps all submitted fields to Prisma", async () => {
    vi.mocked(prisma.tASTER.findFirst).mockResolvedValue({
      taster_id: 17,
      taster_name: "P1",
    } as never)
    const savedSession = { session_id: 42 }
    vi.mocked(prisma.tASTING_SESSION.create).mockResolvedValue(
      savedSession as never,
    )

    const result = await saveTastingSession(makeInput())

    expect(result).toBe(savedSession)
    expect(prisma.tASTER.findFirst).toHaveBeenCalledWith({
      where: { taster_name: "P1" },
    })
    expect(prisma.tASTER.create).not.toHaveBeenCalled()
    expect(prisma.tASTING_SESSION.create).toHaveBeenCalledWith({
      data: {
        session_code: "11112026",
        taster_name: "P1",
        glass: "A",
        taster: { connect: { taster_id: 17 } },
        appearance: { create: { clarity: 2, beer_head: 4 } },
        flavor: {
          create: {
            maltiness: 1,
            hop_aroma: 2,
            richness: 3,
            fruitiness: 4,
            sweetness: 5,
            bitterness: 6,
          },
        },
        detailed_des: {
          create: {
            alcoholic_fusel_notes: true,
            solvent_like: false,
            floral: true,
            currant_like: false,
            caramelly: true,
            grassy: false,
            tallow_fatty_acid: true,
            diacetyl: false,
            tart_butyric_acid: true,
            medicinal_phenolic: false,
            sewage_like: true,
            hydrogen_sulfide: false,
            sulfurous: true,
            cooked_vegetables: false,
            oniony: true,
            grainy_notes: false,
            wort: true,
            burnt_toasted: false,
            oxidized: true,
            citrus: false,
            acetaldehyde: true,
            vanilla: false,
            rough_raw_bitter: true,
            musty: false,
            astringency: true,
            metallic: false,
            light_struck: true,
            sour: false,
            vinegary: true,
            cheesy_isovaleric_acid: false,
          },
        },
      },
      include: includeRelations,
    })

    const createArgs = vi.mocked(prisma.tASTING_SESSION.create).mock.calls[0]?.[0]
    expect(createArgs?.data).not.toHaveProperty("batch")
    expect(createArgs?.data).not.toHaveProperty("beer")
    expect(createArgs?.data).not.toHaveProperty("overall")
  })

  it("creates a missing taster and connects optional relations and overall rating", async () => {
    const input = makeInput()
    input.batchId = 8
    input.beerId = 9
    input.overall = { overallTasting: 7 }
    vi.mocked(prisma.tASTER.findFirst).mockResolvedValue(null)
    vi.mocked(prisma.tASTER.create).mockResolvedValue({
      taster_id: 23,
      taster_name: "P1",
    } as never)
    vi.mocked(prisma.tASTING_SESSION.create).mockResolvedValue({} as never)

    await saveTastingSession(input)

    expect(prisma.tASTER.create).toHaveBeenCalledWith({
      data: { taster_name: "P1" },
    })
    expect(prisma.tASTING_SESSION.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          taster: { connect: { taster_id: 23 } },
          batch: { connect: { batch_id: 8 } },
          beer: { connect: { beer_id: 9 } },
          overall: { create: { overall_tasting: 7 } },
        }),
        include: includeRelations,
      }),
    )
  })
})
