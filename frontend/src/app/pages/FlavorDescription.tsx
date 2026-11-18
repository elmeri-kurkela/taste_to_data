import {
  RadioSelectorList,
  initialRadioValues,
  type RadioValueKey,
  type RadioValues,
} from "../ui/RadioSelectorList";
import { CustomButton } from "../ui/CustomButton";
import { useState } from "react";
import "../styles/App.css";

const flavorFields = [
  "maltiness",
  "hopAroma",
  "body",
  "fruitiness",
  "sweetness",
  "bitterness",
] as const satisfies readonly RadioValueKey[];

export const FlavorDescriptionPage = () => {
  const [radioValues, setRadioValues] = useState<RadioValues>(() => {
    const savedValues = { ...initialRadioValues };
    for (const field of flavorFields) {
      const savedValue = sessionStorage.getItem(`tasting.${field}`);
      if (savedValue !== null) {
        savedValues[field] = savedValue;
      }
    }
    return savedValues;
  });

  const saveFlavorRatings = () => {
    for (const field of flavorFields) {
      sessionStorage.setItem(`tasting.${field}`, radioValues[field]);
    }
  };

  const handleNext = () => {
    saveFlavorRatings();
    window.location.assign("/detaileddescription");
  };
  const handlePrevious = () => {
    saveFlavorRatings();
    window.location.assign("/appearance");
  };
  return (
    <div className="page">
      <p className="title">Flavorin kuvaus</p>
      <p className="subtitle-small">1 - 10</p>
      <div className="components">
        <RadioSelectorList
          values={radioValues}
          onChange={setRadioValues}
          fieldsToShow={flavorFields}
        />
      </div>
      <div className="button-container">
        <CustomButton text="Takaisin" onClick={handlePrevious} />
        <CustomButton text="Seuraava" onClick={handleNext} />
      </div>
    </div>
  );
};
