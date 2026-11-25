import { useRef, useState } from "react";
import "../../styles/App.css";
import { CustomButton } from "../../ui/CustomButton";
import { TextField } from "../../ui/TextField";
import { CheckboxList } from "./CheckboxList";
import { initialCheckboxValues, type CheckboxValues } from "./checkboxValues";
import { RadioSelectorList } from "../../ui/RadioSelectorList";
import {
  initialRadioValues,
  type RadioValues,
} from "../../ui/RadioSelectorList.constants";
//Let me cook T. Jasper
export const TastingForm = () => {
  const date = new Date().toLocaleDateString("fi-FI");

  const [tasterName, setTasterName] = useState("");
  const [radioValues, setRadioValues] =
    useState<RadioValues>(initialRadioValues);

  const [detailedDescription, setDetailedDescription] =
    useState<CheckboxValues>(initialCheckboxValues);
  const [submitMessage, setSubmitMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submissionInProgress = useRef(false);

  // Function for validating tasterID / Accepts only values between P1 - P99
  const isValidTasterId = (value: string) => /^P(?:[1-9]|[1-9]\d)$/.test(value);

  const submitTasting = async () => {
    if (submissionInProgress.current) {
      return;
    }

    // The browser check improves feedback, but the backend validates again.
    const normalizedTasterId = tasterName.trim().toUpperCase();

    if (!isValidTasterId(normalizedTasterId)) {
      setSubmitMessage("Taster ID must be P1 - P99.");
      return;
    }

    submissionInProgress.current = true;
    setIsSubmitting(true);

    try {
      // Vite proxies this relative API path to the backend in development.
      const response = await fetch("/api/tasting-sessions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          tasterName: normalizedTasterId,
          //glass: radioValues.glass,
          appearance: {
            //clarity: Number(radioValues.clarity),
            //beerHead: Number(radioValues.foam),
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
        let message = "The tasting session could not be saved.";

        try {
          const errorBody: { message?: unknown } = await response.json();
          if (
            typeof errorBody.message === "string" &&
            errorBody.message.trim()
          ) {
            message = errorBody.message;
          }
        } catch {
          // Keep the fallback when the response is empty or invalid JSON.
        }

        throw new Error(message);
      }

      let savedSession: unknown;
      try {
        savedSession = await response.json();
      } catch {
        throw new Error(
          "The session may have been saved, but the server returned an invalid response.",
        );
      }

      if (
        typeof savedSession !== "object" ||
        savedSession === null ||
        !("session_code" in savedSession) ||
        typeof savedSession.session_code !== "string" ||
        !savedSession.session_code.trim()
      ) {
        throw new Error(
          "The session may have been saved, but the server returned an invalid session code.",
        );
      }

      setSubmitMessage(`Tasting session ${savedSession.session_code} saved.`);
    } catch (error) {
      console.error(error);
      setSubmitMessage(
        error instanceof Error
          ? error.message
          : "Could not save the tasting session. Please try again.",
      );
    } finally {
      submissionInProgress.current = false;
      setIsSubmitting(false);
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
        <CustomButton
          text={isSubmitting ? "Saving..." : "Submit"}
          onClick={() => void submitTasting()}
        />
        {submitMessage && <p role="status">{submitMessage}</p>}
      </div>
    </div>
  );
};
