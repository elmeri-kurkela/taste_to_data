import { useRef, useState } from "react"
import "../../styles/App.css"
import { CustomButton } from "../../ui/CustomButton"
import RadioSelector from "../../ui/RadioSelector"
import { TextField } from "../../ui/TextField"
import { CheckboxList } from "./CheckboxList"
import { initialCheckboxValues, type CheckboxValues } from "./checkboxValues"

//Let me cook T. Jasper
export const TastingForm = () => {
  const date = new Date().toLocaleDateString("fi-FI")

  const [tasterName, setTasterName] = useState("")
  const appearanceValues = ["1", "2", "3", "4", "5"]
  const [clarity, setClarity] = useState("1")
  const [foam, setFoam] = useState("1")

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
  ]
  const [glass, setGlass] = useState("A")

  const values = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]
  const [maltiness, setMaltiness] = useState("1")
  const [hopAroma, setHopAroma] = useState("1")
  const [body, setBody] = useState("1")
  const [fruitiness, setFruitiness] = useState("1")
  const [sweetness, setSweetness] = useState("1")
  const [bitterness, setBitterness] = useState("1")
  const [detailedDescription, setDetailedDescription] =
    useState<CheckboxValues>(initialCheckboxValues)
  const [submitMessage, setSubmitMessage] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const submissionInProgress = useRef(false)

  // Function for validating tasterID / Accepts only values between P1 - P99
  const isValidTasterId = (value: string) => /^P(?:[1-9]|[1-9]\d)$/.test(value)

  const submitTasting = async () => {
    if (submissionInProgress.current) {
      return
    }

    // The browser check improves feedback, but the backend validates again.
    const normalizedTasterId = tasterName.trim().toUpperCase()

    if (!isValidTasterId(normalizedTasterId)) {
      setSubmitMessage("Taster ID must be P1 - P99.")
      return
    }

    submissionInProgress.current = true
    setIsSubmitting(true)

    try {
      // Vite proxies this relative API path to the backend in development.
      const response = await fetch("/api/tasting-sessions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          tasterName: normalizedTasterId,
          glass,
          appearance: {
            clarity: Number(clarity),
            beerHead: Number(foam),
          },
          // Radio controls keep strings for display; the API expects numbers.
          flavor: {
            maltiness: Number(maltiness),
            hopAroma: Number(hopAroma),
            richness: Number(body),
            fruitiness: Number(fruitiness),
            sweetness: Number(sweetness),
            bitterness: Number(bitterness),
          },
          detailedDescription,
        }),
      })

      if (!response.ok) {
        let message = "The tasting session could not be saved."

        try {
          const errorBody: { message?: unknown } = await response.json()
          if (typeof errorBody.message === "string" && errorBody.message.trim()) {
            message = errorBody.message
          }
        } catch {
          // Keep the fallback when the response is empty or invalid JSON.
        }

        throw new Error(message)
      }

      let savedSession: unknown
      try {
        savedSession = await response.json()
      } catch {
        throw new Error(
          "The session may have been saved, but the server returned an invalid response.",
        )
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
        )
      }

      setSubmitMessage(`Tasting session ${savedSession.session_code} saved.`)
    } catch (error) {
      console.error(error)
      setSubmitMessage(
        error instanceof Error
          ? error.message
          : "Could not save the tasting session. Please try again.",
      )
    } finally {
      submissionInProgress.current = false
      setIsSubmitting(false)
    }
  }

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
  )
}
