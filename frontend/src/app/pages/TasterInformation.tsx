import { useState } from "react";
import "../styles/App.css";
import { TextField } from "../ui/TextField";
import RadioSelector from "../ui/RadioSelector";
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

  const [tasterName, setTasterName] = useState(
    () => sessionStorage.getItem("tasting.tasterName") ?? "",
  );
  const [glass, setGlass] = useState<string>(() => {
    const savedGlass = sessionStorage.getItem("tasting.glass");
    return glasses.find((option) => option === savedGlass) ?? glasses[0];
  });
  const [validationMessage, setValidationMessage] = useState("");

  const handleNext = () => {
    const normalizedTasterId = tasterName.trim().toUpperCase();
    if (!/^P(?:[1-9]|[1-9]\d)$/.test(normalizedTasterId)) {
      setValidationMessage("Taster ID must be P1 - P99.");
      return;
    }

    sessionStorage.setItem("tasting.tasterName", normalizedTasterId);
    sessionStorage.setItem("tasting.glass", glass);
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
            onChange={(value) => {
              setTasterName(value.toUpperCase());
              setValidationMessage("");
            }}
          />
        </div>
        <div className="form-container">
          <p className="subtitle">Lasi</p>
          <RadioSelector options={glasses} value={glass} onChange={setGlass} />
        </div>
        <CustomButton text="Seuraava" onClick={handleNext} />
        {validationMessage && <p role="alert">{validationMessage}</p>}
      </div>
    </div>
  );
};
