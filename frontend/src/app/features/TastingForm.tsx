import "../styles/App.css";
import { CustomButton } from "../ui/CustomButton";
import { useState } from "react";
import RadioSelector from "../ui/RadioSelector";
import { TextField } from "../ui/TextField";

//Let me cook T. Jasper
export const TastingForm = () => {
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
        <CustomButton text="cookkasin" onClick={() => console.log(maltiness)} />
      </div>
    </div>
  );
};
