
import RadioSelector from "./RadioSelector";
import "../styles/App.css";

<<<<<<< HEAD
import {
  fields,
  type RadioValues,
} from "./RadioSelectorList.constants";
=======
const scale = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"] as const;

//const glasses = ["A","B","C","D","E","F","G","H","I","J",] as const; glasses has been separated from this

const fields = [
  { key: "maltiness", label: "Maltaisuus", options: scale },
  { key: "hopAroma", label: "Humalan aromi", options: scale },
  { key: "body", label: "Täyteläisyys", options: scale },
  { key: "fruitiness", label: "Hedelmäisyys", options: scale },
  { key: "sweetness", label: "Makeus", options: scale },
  { key: "bitterness", label: "Katkeruus", options: scale },
] as const;

export type RadioValues = Record<(typeof fields)[number]["key"], string>;
export type RadioValueKey = keyof RadioValues;

export const initialRadioValues = Object.fromEntries(
  fields.map(({ key, options }) => [key, options[0]]),
) as RadioValues;
>>>>>>> feature/page-uis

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
  <div className="components">
    {fields
      .filter(({ key }) => !fieldsToShow || fieldsToShow.includes(key))
      .map(({ key, label, options }) => (
        <div className="form-container" key={key}>
          <p className="subtitle">{label}</p>
          <RadioSelector
            options={options}
            value={values[key]}
            onChange={(value) => onChange({ ...values, [key]: value })}
          />
        </div>
      ))}
  </div>
);
