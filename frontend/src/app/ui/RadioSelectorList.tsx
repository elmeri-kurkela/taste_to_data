import RadioSelector from "./RadioSelector";

const appearance = ["1", "2", "3", "4", "5"] as const;
const scale = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"] as const;
const glasses = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
] as const;

const fields = [
  { key: "glass", label: "Glass", options: glasses },
  { key: "clarity", label: "Clarity", options: appearance },
  { key: "foam", label: "Foam", options: appearance },
  { key: "maltiness", label: "Maltiness", options: scale },
  { key: "hopAroma", label: "Hop Aroma", options: scale },
  { key: "body", label: "Body", options: scale },
  { key: "fruitiness", label: "Fruitiness", options: scale },
  { key: "sweetness", label: "Sweetness", options: scale },
  { key: "bitterness", label: "Bitterness", options: scale },
] as const;

export type RadioValues = Record<(typeof fields)[number]["key"], string>;
export type RadioValueKey = keyof RadioValues;

export const initialRadioValues = Object.fromEntries(
  fields.map(({ key, options }) => [key, options[0]]),
) as RadioValues;

type RadioSelectorListProps = {
  values: RadioValues;
  onChange: (values: RadioValues) => void;
  fieldsToShow?: readonly RadioValueKey[];
};

export const RadioSelectorList = ({
  values,
  onChange,
  fieldsToShow,
}: RadioSelectorListProps) => (
  <>
    {fields
      .filter(({ key }) => !fieldsToShow || fieldsToShow.includes(key))
      .map(({ key, label, options }) => (
      <div className="form-container" key={key}>
        <p>{label}</p>
        <RadioSelector
          options={options}
          value={values[key]}
          onChange={(value) => onChange({ ...values, [key]: value })}
        />
      </div>
      ))}
  </>
);
