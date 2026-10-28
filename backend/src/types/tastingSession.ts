export type CreateTastingSessionInput = {
  tasterName: string
  batchId?: number
  beerId?: number
  glass: string

  appearance: {
    clarity: number
    beerHead: number
  }

  flavor: {
    maltiness: number
    hopAroma: number
    richness: number
    fruitiness: number
    sweetness: number
    bitterness: number
  }

  overall?: {
    overallTasting: number
  }

  detailedDescription: {
    alcoholicFuselNotes: boolean
    solventLike: boolean
    floral: boolean
    currantLike: boolean
    caramelly: boolean
    grassy: boolean
    tallowFattyAcid: boolean
    diacetyl: boolean
    tartButyricAcid: boolean
    medicinalPhenolic: boolean
    sewageLike: boolean
    hydrogenSulfide: boolean
    sulfurous: boolean
    cookedVegetables: boolean
    oniony: boolean
    grainyNotes: boolean
    wort: boolean
    burntToasted: boolean
    oxidized: boolean
    citrus: boolean
    acetaldehyde: boolean
    vanilla: boolean
    roughRawBitter: boolean
    musty: boolean
    astringency: boolean
    metallic: boolean
    lightStruck: boolean
    sour: boolean
    vinegary: boolean
    cheesyIsovalericAcid: boolean
  }
}
