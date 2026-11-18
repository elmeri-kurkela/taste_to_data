import { useState } from "react";
import "../styles/App.css";
import { CheckboxList } from "../features/tasting/CheckboxList";
//import {
//  initialCheckboxValues,
//  type CheckboxValues,
//} from "../features/tasting/checkboxValues";
import { TextField } from "../ui/TextField";
import { CustomButton } from "../ui/CustomButton";
import RadioSelector from "../ui/RadioSelector";

const overallScores = ["1", "2", "3", "4", "5"] as const;
//const [detailedDescription, setDetailedDescription] = useState<CheckboxValues>(
//  initialCheckboxValues,
//);

export const DetailedDescriptionPage = () => {
  const [score, setScore] = useState<string>(overallScores[0]);
  const [otherFeedback, setOtherFeedback] = useState("");
  const handleSend = () => {
    // to next page
  };
  const handlePrevious = () => {
    window.location.assign("/flavordescription");
  };

  return (
    <div className="page">
      <p className="title">Tarkentava kuvaus</p>
      <div className="components">
        <div className="form-container">
          <CheckboxList />
          <p className="subtitle">Muu, mikä?</p>
          <TextField
            text=""
            value={otherFeedback}
            onChange={setOtherFeedback}
          />
        </div>
        <div className="section">
          <p className="title">Kokonaisarvosana</p>
          <div className="form-container">
            <p className="subtitle-small">1 = virheellinen, 5 = virheetön</p>
            <RadioSelector
              options={overallScores}
              value={score}
              onChange={setScore}
            />
          </div>
        </div>
      </div>
      <div className="button-container">
        <CustomButton text="Takaisin" onClick={handlePrevious} />
        <CustomButton text="Lähetä" onClick={handleSend} />
      </div>
    </div>
  );
};
