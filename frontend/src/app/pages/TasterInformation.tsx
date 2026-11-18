import { useState } from "react";
import "../styles/App.css";
import { TextField } from "../ui/TextField";
import RadioSelector from "../ui/RadioSelector";
//import { glasses } from "../ui/RadioSelectorList";
import { CustomButton } from "../ui/CustomButton";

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

export const TasterInformationPage = () => {
  const date = new Date().toLocaleDateString("fi-FI");

  const [tasterName, setTasterName] = useState("");
  const [glass, setGlass] = useState<string>(glasses[0]);

  const handleNext = () => {
    window.location.assign("/appearance");
  };

  return (
    <div className="page">
      <h1 className="title">Maistelulomake</h1>
      <div className="components">
        <p className="subtitle-small">{date}</p>
        <div className="form-container">
          <TextField
            text="Maistaja"
            placeholder="P1-P99"
            value={tasterName}
            onChange={(value) => setTasterName(value.toUpperCase())}
          />
        </div>
        <div className="form-container">
          <p className="subtitle">Lasi</p>
          <RadioSelector options={glasses} value={glass} onChange={setGlass} />
        </div>
        <CustomButton text="Seuraava" onClick={handleNext} />
      </div>
    </div>
  );
};
