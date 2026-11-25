import RadioSelector from "./RadioSelector";
import { fields, type RadioValueKey, type RadioValues } from "./RadioSelectorList.constants";
import "../styles/App.css";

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
