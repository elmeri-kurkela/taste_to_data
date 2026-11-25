import { CustomButton } from "../ui/CustomButton";
import { useState } from "react";
import RadioSelector from "../ui/RadioSelector";
import "../styles/App.css";

const scale = ["1", "2", "3", "4", "5"] as const;

export const AppearancePage = () => {
  const [clarity, setClarity] = useState(
    () => sessionStorage.getItem("tasting.clarity") ?? "1",
  );
  const [foam, setFoam] = useState(
    () => sessionStorage.getItem("tasting.foam") ?? "1",
  );

  const saveAppearance = () => {
    sessionStorage.setItem("tasting.clarity", clarity);
    sessionStorage.setItem("tasting.foam", foam);
  };

  const handleNext = () => {
    saveAppearance();
    window.location.assign("/flavordescription");
  };
  const handlePrevious = () => {
    saveAppearance();
    window.location.assign("/tasterinformation");
  };

  return (
    <div className="page">
      <h1 className="title">Ulkonäkö</h1>
      <div className="components">
        <div className="form-container">
          <p className="subtitle">Kirkkaus</p>
          <p className="subtitle-small">1 = samea, 5 = kirkas</p>
          <RadioSelector
            options={scale}
            value={clarity}
            onChange={(value) => {
              setClarity(value);
              sessionStorage.setItem("tasting.clarity", value);
            }}
          />
        </div>
        <div className="form-container">
          <h2 className="subtitle">Vaahtokukka</h2>
          <RadioSelector
            options={scale}
            value={foam}
            onChange={(value) => {
              setFoam(value);
              sessionStorage.setItem("tasting.foam", value);
            }}
          />
        </div>
        <div className="button-container">
          <CustomButton text="Takaisin" onClick={handlePrevious} />
          <CustomButton text="Seuraava" onClick={handleNext} />
        </div>
      </div>
    </div>
  );
};
