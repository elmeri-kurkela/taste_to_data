import {
  RadioSelectorList,
} from "../ui/RadioSelectorList";
import {
  initialRadioValues,
  type RadioValues,
} from "../ui/RadioSelectorList.constants";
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
] as const;

const storageKeys = {
  maltiness: "tasting.maltiness",
  hopAroma: "tasting.hopAroma",
  body: "tasting.body",
  fruitiness: "tasting.fruitiness",
  sweetness: "tasting.sweetness",
  bitterness: "tasting.bitterness",
} as const;

export const FlavorDescriptionPage = () => {
  const [radioValues, setRadioValues] =
    useState<RadioValues>(() => ({
      ...initialRadioValues,
      ...Object.fromEntries(
        flavorFields.map((field) => [
          field,
          sessionStorage.getItem(storageKeys[field]) ?? initialRadioValues[field],
        ]),
      ),
    }));

  const handleNext = () => {
    window.location.assign("/detaileddescription");
  };
  const handlePrevious = () => {
    window.location.assign("/appearance");
  };
  return (
    <div className="page">
      <p className="title">Flavorin kuvaus</p>
      <p className="subtitle-small">1 - 10</p>
      <div className="components">
        <RadioSelectorList
          values={radioValues}
          fieldsToShow={flavorFields}
          onChange={(values) => {
            setRadioValues(values);
            flavorFields.forEach((field) =>
              sessionStorage.setItem(storageKeys[field], values[field]),
            );
          }}
        />
      </div>
      <div className="button-container">
        <CustomButton text="Takaisin" onClick={handlePrevious} />
        <CustomButton text="Seuraava" onClick={handleNext} />
      </div>
    </div>
  );
};
