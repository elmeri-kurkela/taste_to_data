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

  const [tasterName, setTasterName] = useState(
    () => sessionStorage.getItem("tasting.tasterName") ?? "",
  );
  const [glass, setGlass] = useState(
    () => sessionStorage.getItem("tasting.glass") ?? glasses[0],
  );
  const [error, setError] = useState("");

  const handleNext = () => {
    const normalizedName = tasterName.trim().toUpperCase();
    if (!/^P(?:[1-9]|[1-9]\d)$/.test(normalizedName)) {
      setError("Taster ID must be P1 - P99.");
      return;
    }
    sessionStorage.setItem("tasting.tasterName", normalizedName);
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
              const normalized = value.toUpperCase();
              setTasterName(normalized);
              sessionStorage.setItem("tasting.tasterName", normalized);
              setError("");
            }}
          />
        </div>
        <div className="form-container">
          <p className="subtitle">Lasi</p>
          <RadioSelector
            options={glasses}
            value={glass}
            onChange={(value) => {
              setGlass(value);
              sessionStorage.setItem("tasting.glass", value);
            }}
          />
        </div>
        {error && <p role="alert">{error}</p>}
        <CustomButton text="Seuraava" onClick={handleNext} />
      </div>
    </div>
  );
};
