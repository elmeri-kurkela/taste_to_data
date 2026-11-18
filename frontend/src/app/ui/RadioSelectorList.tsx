
import RadioSelector from "./RadioSelector";

import {
  fields,
  type RadioValues,
} from "./RadioSelectorList.constants";

type RadioSelectorListProps = {
  values: RadioValues;
  onChange: (values: RadioValues) => void;
};

export const RadioSelectorList = ({
  values,
  onChange,
}: RadioSelectorListProps) => (
  <>
    {fields.map(({ key, label, options }) => (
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
