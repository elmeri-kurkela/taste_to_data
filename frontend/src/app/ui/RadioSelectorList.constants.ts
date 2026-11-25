
const appearance = ["1", "2", "3", "4", "5"] as const;

const scale = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"] as const;

const glasses = [
  "A", "B", "C", "D", "E", "F",
  "G", "H", "I", "J", "K", "L",
] as const;

export const fields = [
  { key: "glass", label: "Glass", options: glasses },
  { key: "clarity", label: "Clarity", options: appearance },
  { key: "foam", label: "Foam", options: appearance },
  { key: "maltiness", label: "Maltaisuus", options: scale },
  { key: "hopAroma", label: "Humalan aromi", options: scale },
  { key: "body", label: "Täyteläisyys", options: scale },
  { key: "fruitiness", label: "Hedelmäisyys", options: scale },
  { key: "sweetness", label: "Makeus", options: scale },
  { key: "bitterness", label: "Katkeruus", options: scale },
] as const;

export type RadioValues = Record<
  (typeof fields)[number]["key"],
  string
>;
export type RadioValueKey = keyof RadioValues;

export const initialRadioValues = Object.fromEntries(
  fields.map(({ key, options }) => [key, options[0]]),
) as RadioValues;
