import { useCallback, useRef, useState } from "react";
import "../styles/App.css";
import { CheckboxList } from "../features/tasting/CheckboxList";
import {
  initialCheckboxValues,
  type CheckboxValues,
} from "../features/tasting/checkboxValues";
import { TextField } from "../ui/TextField";
import { CustomButton } from "../ui/CustomButton";
import RadioSelector from "../ui/RadioSelector";

const overallScores = ["1", "2", "3", "4", "5"] as const;
const checkboxStorageKey = "tasting.detailedDescription";
const draftStorageKeys = [
  "tasting.tasterName",
  "tasting.glass",
  "tasting.clarity",
  "tasting.foam",
  "tasting.maltiness",
  "tasting.hopAroma",
  "tasting.body",
  "tasting.fruitiness",
  "tasting.sweetness",
  "tasting.bitterness",
  checkboxStorageKey,
  "tasting.overallScore",
  "tasting.otherFeedback",
];

function loadCheckboxValues(): CheckboxValues {
  const savedValues = sessionStorage.getItem(checkboxStorageKey);
  if (!savedValues) return initialCheckboxValues;

  try {
    const parsed: unknown = JSON.parse(savedValues);
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      Object.keys(initialCheckboxValues).every(
        (key) => typeof (parsed as Record<string, unknown>)[key] === "boolean",
      )
    ) {
      return parsed as CheckboxValues;
    }
  } catch {
    // Start from unchecked values if the saved draft is malformed.
  }

  return initialCheckboxValues;
}

function loadOverallScore(): string {
  const savedScore = sessionStorage.getItem("tasting.overallScore");
  return overallScores.find((score) => score === savedScore) ?? overallScores[0];
}

function parseRating(key: string, maximum: number): number | null {
  const value = Number(sessionStorage.getItem(key));
  return Number.isInteger(value) && value >= 1 && value <= maximum
    ? value
    : null;
}

export const DetailedDescriptionPage = () => {
  const [score, setScore] = useState<string>(loadOverallScore);
  const [otherFeedback, setOtherFeedback] = useState(
    () => sessionStorage.getItem("tasting.otherFeedback") ?? "",
  );
  const [detailedDescription, setDetailedDescription] =
    useState<CheckboxValues>(loadCheckboxValues);
  const [submitMessage, setSubmitMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submissionInProgress = useRef(false);

  const handleCheckboxChange = useCallback((values: CheckboxValues) => {
    setDetailedDescription(values);
    sessionStorage.setItem(checkboxStorageKey, JSON.stringify(values));
  }, []);

  const saveDetailedValues = () => {
    sessionStorage.setItem(checkboxStorageKey, JSON.stringify(detailedDescription));
    sessionStorage.setItem("tasting.overallScore", score);
    sessionStorage.setItem("tasting.otherFeedback", otherFeedback);
  };

  const handleSend = async () => {
    if (submissionInProgress.current) return;

    saveDetailedValues();
    const tasterName = sessionStorage.getItem("tasting.tasterName") ?? "";
    if (!/^P(?:[1-9]|[1-9]\d)$/.test(tasterName)) {
      setSubmitMessage("Taster ID must be P1 - P99. Return to the first page to correct it.");
      return;
    }

    const glass = sessionStorage.getItem("tasting.glass") ?? "";
    const clarity = parseRating("tasting.clarity", 5);
    const beerHead = parseRating("tasting.foam", 5);
    const maltiness = parseRating("tasting.maltiness", 10);
    const hopAroma = parseRating("tasting.hopAroma", 10);
    const richness = parseRating("tasting.body", 10);
    const fruitiness = parseRating("tasting.fruitiness", 10);
    const sweetness = parseRating("tasting.sweetness", 10);
    const bitterness = parseRating("tasting.bitterness", 10);
    if (
      !/^[A-L]$/.test(glass) ||
      clarity === null ||
      beerHead === null ||
      maltiness === null ||
      hopAroma === null ||
      richness === null ||
      fruitiness === null ||
      sweetness === null ||
      bitterness === null
    ) {
      setSubmitMessage("Tasting information is incomplete. Return to the previous pages and complete each section.");
      return;
    }

    submissionInProgress.current = true;
    setIsSubmitting(true);
    setSubmitMessage("");

    try {
      const response = await fetch("/api/tasting-sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tasterName,
          glass,
          appearance: { clarity, beerHead },
          flavor: {
            maltiness,
            hopAroma,
            richness,
            fruitiness,
            sweetness,
            bitterness,
          },
          overall: { overallTasting: Number(score) },
          detailedDescription,
        }),
      });

      if (!response.ok) {
        let message = "The tasting session could not be saved.";
        try {
          const errorBody: { message?: unknown } = await response.json();
          if (typeof errorBody.message === "string" && errorBody.message.trim()) {
            message = errorBody.message;
          }
        } catch {
          // Keep the fallback when the response body is empty or invalid JSON.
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

      draftStorageKeys.forEach((key) => sessionStorage.removeItem(key));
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

  const handlePrevious = () => {
    saveDetailedValues();
    window.location.assign("/flavordescription");
  };

  return (
    <div className="page">
      <p className="title">Tarkentava kuvaus</p>
      <div className="components">
        <div className="form-container">
          <CheckboxList
            initialValues={detailedDescription}
            onChange={handleCheckboxChange}
          />
          <p className="subtitle">Muu, mikä?</p>
          <TextField
            text=""
            value={otherFeedback}
            onChange={(value) => {
              setOtherFeedback(value);
              sessionStorage.setItem("tasting.otherFeedback", value);
            }}
          />
        </div>
        <div className="section">
          <p className="title">Kokonaisarvosana</p>
          <div className="form-container">
            <p className="subtitle-small">1 = virheellinen, 5 = virheetön</p>
            <RadioSelector
              options={overallScores}
              value={score}
              onChange={(value) => {
                setScore(value);
                sessionStorage.setItem("tasting.overallScore", value);
              }}
            />
          </div>
        </div>
      </div>
      <div className="button-container">
        <CustomButton text="Takaisin" onClick={handlePrevious} />
        <CustomButton
          text={isSubmitting ? "Saving..." : "Lähetä"}
          onClick={() => void handleSend()}
        />
      </div>
      {submitMessage && <p role="status">{submitMessage}</p>}
    </div>
  );
};
