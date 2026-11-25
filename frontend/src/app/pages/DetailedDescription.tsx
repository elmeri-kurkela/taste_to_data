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

const readCheckboxValues = (): CheckboxValues => {
  try {
    const stored = sessionStorage.getItem("tasting.detailedDescription");
    if (!stored) return initialCheckboxValues;
    const parsed: unknown = JSON.parse(stored);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return initialCheckboxValues;
    }
    const saved = parsed as Partial<CheckboxValues>;
    return {
      ...saved,
      ...Object.fromEntries(
        Object.entries(initialCheckboxValues).filter(([key]) => !(key in saved)),
      ),
    } as CheckboxValues;
  } catch {
    return initialCheckboxValues;
  }
};

export const DetailedDescriptionPage = () => {
  const [score, setScore] = useState(
    () => sessionStorage.getItem("tasting.overallScore") ?? overallScores[0],
  );
  const [otherFeedback, setOtherFeedback] = useState(
    () => sessionStorage.getItem("tasting.otherFeedback") ?? "",
  );
  const [checkboxValues, setCheckboxValues] = useState(readCheckboxValues);
  const [submitMessage, setSubmitMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submissionInProgress = useRef(false);
  const handleCheckboxChange = useCallback((values: CheckboxValues) => {
    setCheckboxValues(values);
    sessionStorage.setItem("tasting.detailedDescription", JSON.stringify(values));
  }, []);

  const handleSend = async () => {
    if (submissionInProgress.current) return;

    const tasterName = (sessionStorage.getItem("tasting.tasterName") ?? "")
      .trim()
      .toUpperCase();
    if (!/^P(?:[1-9]|[1-9]\d)$/.test(tasterName)) {
      setSubmitMessage("Taster ID must be P1 - P99.");
      return;
    }

    const rating = (key: string) =>
      Number(sessionStorage.getItem(`tasting.${key}`) ?? "1");
    const payload = {
      tasterName,
      glass: sessionStorage.getItem("tasting.glass") ?? "A",
      appearance: {
        clarity: rating("clarity"),
        beerHead: rating("foam"),
      },
      flavor: {
        maltiness: rating("maltiness"),
        hopAroma: rating("hopAroma"),
        richness: rating("body"),
        fruitiness: rating("fruitiness"),
        sweetness: rating("sweetness"),
        bitterness: rating("bitterness"),
      },
      overall: { overallTasting: rating("overallScore") },
      detailedDescription: checkboxValues,
    };

    submissionInProgress.current = true;
    setIsSubmitting(true);
    setSubmitMessage("");

    try {
      const response = await fetch("/api/tasting-sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        let message = "The tasting session could not be saved.";
        try {
          const errorBody: { message?: unknown } = await response.json();
          if (typeof errorBody.message === "string" && errorBody.message.trim()) {
            message = errorBody.message;
          }
        } catch {
          // Use the fallback when the server response is empty or invalid JSON.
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

      for (const key of [
        "tasterName",
        "glass",
        "clarity",
        "foam",
        "maltiness",
        "hopAroma",
        "body",
        "fruitiness",
        "sweetness",
        "bitterness",
        "overallScore",
        "otherFeedback",
        "detailedDescription",
      ]) {
        sessionStorage.removeItem(`tasting.${key}`);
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

  const handlePrevious = () => window.location.assign("/flavordescription");

  return (
    <div className="page">
      <p className="title">Tarkentava kuvaus</p>
      <div className="components">
        <div className="form-container">
          <CheckboxList
            initialValues={checkboxValues}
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
