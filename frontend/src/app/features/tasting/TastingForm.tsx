import { useState } from "react";
import "../../styles/App.css";
import { CustomButton } from "../../ui/CustomButton";
import { TextField } from "../../ui/TextField";
import { CheckboxList } from "./CheckboxList";
import { initialCheckboxValues, type CheckboxValues } from "./checkboxValues";
import {
  RadioSelectorList,
  initialRadioValues,
  type RadioValues,
} from "../../ui/RadioSelectorList";

//Let me cook T. Jasper
export const TastingForm = () => {
  const date = new Date().toLocaleDateString("fi-FI");

  const [tasterName, setTasterName] = useState("");
  const [radioValues, setRadioValues] =
    useState<RadioValues>(initialRadioValues);

  const [detailedDescription, setDetailedDescription] =
    useState<CheckboxValues>(initialCheckboxValues);
  const [submitMessage, setSubmitMessage] = useState("");

  // Function for validating tasterID / Accepts only values between P1 - P99
  const isValidTasterId = (value: string) => /^P(?:[1-9]|[1-9]\d)$/.test(value);

  const submitTasting = async () => {
    // The browser check improves feedback, but the backend validates again.
    const normalizedTasterId = tasterName.trim().toUpperCase();

    if (!isValidTasterId(normalizedTasterId)) {
      setSubmitMessage("Taster ID must be P1 - P99.");
      return;
    }

    try {
      // Vite proxies this relative API path to the backend in development.
      const response = await fetch("/api/tasting-sessions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          tasterName: normalizedTasterId,
          glass: radioValues.glass,
          appearance: {
            clarity: Number(radioValues.clarity),
            beerHead: Number(radioValues.foam),
          },
          // Radio controls keep strings for display; the API expects numbers.
          flavor: {
            maltiness: Number(radioValues.maltiness),
            hopAroma: Number(radioValues.hopAroma),
            richness: Number(radioValues.body),
            fruitiness: Number(radioValues.fruitiness),
            sweetness: Number(radioValues.sweetness),
            bitterness: Number(radioValues.bitterness),
          },
          detailedDescription,
        }),
      });

      if (!response.ok) {
        const errorBody: { message?: string } = await response.json();
        throw new Error(
          errorBody.message ?? "The tasting session could not be saved.",
        );
      }

      const savedSession: { session_code: string } = await response.json();
      setSubmitMessage(`Tasting session ${savedSession.session_code} saved.`);
    } catch (error) {
      console.error(error);
      setSubmitMessage(
        error instanceof Error
          ? error.message
          : "Could not save the tasting session. Please try again.",
      );
    }
  };

  return (
    <div className="page">
      <h1 className="title">Tasting Form</h1>
      <div className="components">
        <p>{date}</p>
        <div className="form-container">
          <TextField
            text="Taster ID"
            placeholder="Enter your taster ID"
            value={tasterName}
            onChange={(value) => setTasterName(value.toUpperCase())}
          />
        </div>
        <RadioSelectorList values={radioValues} onChange={setRadioValues} />
        <p>Detailed description</p>
        <CheckboxList onChange={setDetailedDescription} />
        {/* Other, what? -field needed here*/}
        <CustomButton text="Submit" onClick={() => void submitTasting()} />
        {submitMessage && <p role="status">{submitMessage}</p>}
      </div>
    </div>
  );
};
