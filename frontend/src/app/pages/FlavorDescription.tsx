import {
  RadioSelectorList,
  initialRadioValues,
  type RadioValues,
} from "../ui/RadioSelectorList";
import { CustomButton } from "../ui/CustomButton";
import { useState } from "react";
import "../styles/App.css";

export const FlavorDescriptionPage = () => {
  const [radioValues, setRadioValues] =
    useState<RadioValues>(initialRadioValues);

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
        <RadioSelectorList values={radioValues} onChange={setRadioValues} />
      </div>
      <div className="button-container">
        <CustomButton text="Takaisin" onClick={handlePrevious} />
        <CustomButton text="Seuraava" onClick={handleNext} />
      </div>
    </div>
  );
};
