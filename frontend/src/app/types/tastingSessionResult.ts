export type TastingSessionResult = {
  session_id: number
  session_code: string
  taster_name: string
  glass: string | null
  date_record: string
  appearance: { clarity: number; beer_head: number } | null
  flavor:
    | {
        maltiness: number
        hop_aroma: number
        richness: number
        fruitiness: number
        sweetness: number
        bitterness: number
      }
    | null
  overall: { overall_tasting: number } | null
  detailed_des: Record<string, boolean | null> | null
}
