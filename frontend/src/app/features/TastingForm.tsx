import "../styles/App.css";
import { CustomButton } from "../ui/CustomButton";
import { useState } from "react";
import RadioSelector from "../ui/RadioSelector";
import { TextField } from "../ui/TextField";
import { CheckboxList } from "../ui/CheckboxList";

//Let me cook T. Jasper
export const TastingForm = () => {
  const date = new Date().toLocaleDateString("fi-FI");

  const appearanceValues = ["1", "2", "3", "4", "5"];
  const [clarity, setClarity] = useState("1");
  const [foam, setFoam] = useState("1");

  const glassValues = [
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
  ];
  const [glass, setGlass] = useState("A");

  const values = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];
  const [maltiness, setMaltiness] = useState("1");
  const [hopAroma, setHopAroma] = useState("1");
  const [body, setBody] = useState("1");
  const [fruitiness, setFruitiness] = useState("1");
  const [sweetness, setSweetness] = useState("1");
  const [bitterness, setBitterness] = useState("1");

  return (
    <div className="page">
      <h1 className="title">Tasting Form</h1>
      <div className="components">
        <p>{date}</p>
        <div className="form-container">
          <TextField text="Taster" placeholder='"P1"'></TextField>
          <p>Glass</p>
          <RadioSelector
            options={glassValues}
            value={glass}
            onChange={setGlass}
          />
        </div>
        <div className="form-container">
          <p>Clarity</p>
          <RadioSelector
            options={appearanceValues}
            value={clarity}
            onChange={setClarity}
          />
        </div>
        <div className="form-container">
          <p>Foam</p>
          <RadioSelector
            options={appearanceValues}
            value={foam}
            onChange={setFoam}
          />
        </div>
        <div className="form-container">
          <p>Maltiness</p>
          <RadioSelector
            options={values}
            value={maltiness}
            onChange={setMaltiness}
          />
        </div>
        <div className="form-container">
          <p>Hop Aroma</p>
          <RadioSelector
            options={values}
            value={hopAroma}
            onChange={setHopAroma}
          />
        </div>
        <div className="form-container">
          <p>Body</p>
          <RadioSelector options={values} value={body} onChange={setBody} />
        </div>
        <div className="form-container">
          <p>Fruitiness</p>
          <RadioSelector
            options={values}
            value={fruitiness}
            onChange={setFruitiness}
          />
        </div>
        <div className="form-container">
          <p>Sweetness</p>
          <RadioSelector
            options={values}
            value={sweetness}
            onChange={setSweetness}
          />
        </div>
        <div className="form-container">
          <p>Bitterness</p>
          <RadioSelector
            options={values}
            value={bitterness}
            onChange={setBitterness}
          />
        </div>
        <CustomButton text="cookkasin" onClick={() => console.log(glass)} />
        <TextField text="Batch ID:" placeholder="1234"></TextField>
        <p>Maltiness</p>
        <RadioSelector
          options={values}
          value={maltiness}
          onChange={setMaltiness}
        />
        <p>Hop Aroma</p>
        <RadioSelector
          options={values}
          value={hopAroma}
          onChange={setHopAroma}
        />
        <p>Body</p>
        <RadioSelector options={values} value={body} onChange={setBody} />
        <p>Fruitiness</p>
        <RadioSelector
          options={values}
          value={fruitiness}
          onChange={setFruitiness}
        />
        <p>Sweetness</p>
        <RadioSelector
          options={values}
          value={sweetness}
          onChange={setSweetness}
        />
        <p>Bitterness</p>
        <RadioSelector
          options={values}
          value={bitterness}
          onChange={setBitterness}
        />
        <p>Tarkentava kuvaus</p>
        <CheckboxList />
        // "Other, what" -field needed here !
        <CustomButton text="cookkasin" onClick={() => console.log(maltiness)} />
      </div>
    </div>
  );
};
