import { prisma } from "../lib/prisma.js"
import type { CreateTastingSessionInput } from "../types/tastingSession.js"

function getSessionCode(date: Date): string {
  // The date code groups all tasting submissions made on the same calendar day.
  const day = String(date.getDate()).padStart(2, "0")
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const year = date.getFullYear()

  return `${day}${month}${year}`
}

export async function saveTastingSession(input: CreateTastingSessionInput) {
  // Keep the normalized taster table relation while allowing the submitted
  // name to be preserved directly on each session.
  const existingTaster = await prisma.tASTER.findFirst({
    where: { taster_name: input.tasterName },
  })
  const taster =
    existingTaster ??
    (await prisma.tASTER.create({
      data: { taster_name: input.tasterName },
    }))

  return prisma.tASTING_SESSION.create({
    data: {
      session_code: getSessionCode(new Date()),
      taster_name: input.tasterName,
      glass: input.glass,

      taster: {
        connect: {
          taster_id: taster.taster_id,
        },
      },

      // Beer and batch are assigned by an administrator after tasting.
      ...(input.batchId === undefined
        ? {}
        : { batch: { connect: { batch_id: input.batchId } } }),
      ...(input.beerId === undefined
        ? {}
        : { beer: { connect: { beer_id: input.beerId } } }),

      appearance: {
        create: {
          clarity: input.appearance.clarity,
          beer_head: input.appearance.beerHead,
        },
      },

      flavor: {
        create: {
          maltiness: input.flavor.maltiness,
          hop_aroma: input.flavor.hopAroma,
          richness: input.flavor.richness,
          fruitiness: input.flavor.fruitiness,
          sweetness: input.flavor.sweetness,
          bitterness: input.flavor.bitterness,
        },
      },

      ...(input.overall === undefined
        ? {}
        : {
            overall: {
              create: {
                overall_tasting: input.overall.overallTasting,
              },
            },
          }),

      detailed_des: {
        create: {
          alcoholic_fusel_notes: input.detailedDescription.alcoholicFuselNotes,
          solvent_like: input.detailedDescription.solventLike,
          floral: input.detailedDescription.floral,
          currant_like: input.detailedDescription.currantLike,
          caramelly: input.detailedDescription.caramelly,
          grassy: input.detailedDescription.grassy,
          tallow_fatty_acid: input.detailedDescription.tallowFattyAcid,
          diacetyl: input.detailedDescription.diacetyl,
          tart_butyric_acid: input.detailedDescription.tartButyricAcid,
          medicinal_phenolic: input.detailedDescription.medicinalPhenolic,
          sewage_like: input.detailedDescription.sewageLike,
          hydrogen_sulfide: input.detailedDescription.hydrogenSulfide,
          sulfurous: input.detailedDescription.sulfurous,
          cooked_vegetables: input.detailedDescription.cookedVegetables,
          oniony: input.detailedDescription.oniony,
          grainy_notes: input.detailedDescription.grainyNotes,
          wort: input.detailedDescription.wort,
          burnt_toasted: input.detailedDescription.burntToasted,
          oxidized: input.detailedDescription.oxidized,
          citrus: input.detailedDescription.citrus,
          acetaldehyde: input.detailedDescription.acetaldehyde,
          vanilla: input.detailedDescription.vanilla,
          rough_raw_bitter: input.detailedDescription.roughRawBitter,
          musty: input.detailedDescription.musty,
          astringency: input.detailedDescription.astringency,
          metallic: input.detailedDescription.metallic,
          light_struck: input.detailedDescription.lightStruck,
          sour: input.detailedDescription.sour,
          vinegary: input.detailedDescription.vinegary,
          cheesy_isovaleric_acid:
            input.detailedDescription.cheesyIsovalericAcid,
        },
      },
    },

    include: {
      taster: true,
      batch: true,
      beer: true,
      appearance: true,
      flavor: true,
      overall: true,
      detailed_des: true,
    },
  })
}

export async function getTastingSessions() {
  return prisma.tASTING_SESSION.findMany({
    orderBy: [{ date_record: "desc" }, { session_id: "desc" }],
    select: {
      session_id: true,
      session_code: true,
      taster_name: true,
      glass: true,
      date_record: true,
      appearance: {
        select: {
          clarity: true,
          beer_head: true,
        },
      },
      flavor: {
        select: {
          maltiness: true,
          hop_aroma: true,
          richness: true,
          fruitiness: true,
          sweetness: true,
          bitterness: true,
        },
      },
      overall: {
        select: {
          overall_tasting: true,
        },
      },
      detailed_des: true,
    },
  })
}
