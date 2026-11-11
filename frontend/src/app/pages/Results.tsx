import { useEffect, useState } from "react"
import TastingBarChart from "../components/BarChart"
import FlavourPieChart from "../components/PieChart"
import SpiderChart from "../components/RadarChart"
import type { TastingSessionResult } from "../types/tastingSessionResult"
import "../styles/App.css"

type ResultsState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "empty" }
  | { status: "ready"; sessions: TastingSessionResult[] }

export const ResultsPage = () => {
  const [results, setResults] = useState<ResultsState>({ status: "loading" })

  useEffect(() => {
    const controller = new AbortController()

    const fetchResults = async () => {
      try {
        const response = await fetch("/api/tasting-sessions", {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error("Results could not be loaded. Please try again.")
        }

        const sessions: unknown = await response.json()
        if (!Array.isArray(sessions)) {
          throw new Error("The server returned invalid results data.")
        }

        setResults(
          sessions.length === 0
            ? { status: "empty" }
            : {
                status: "ready",
                sessions: sessions as TastingSessionResult[],
              },
        )
      } catch (error) {
        if (controller.signal.aborted) {
          return
        }

        setResults({
          status: "error",
          message:
            error instanceof Error
              ? error.message
              : "Results could not be loaded. Please try again.",
        })
      }
    }

    void fetchResults()

    return () => controller.abort()
  }, [])

  return (
    <>
      <h1 className="title">Results</h1>
      {results.status === "loading" && <p role="status">Loading results…</p>}
      {results.status === "error" && <p role="alert">{results.message}</p>}
      {results.status === "empty" && (
        <p role="status">No tasting results are available yet.</p>
      )}
      {results.status === "ready" && (
        <>
          <SpiderChart sessions={results.sessions} />
          <h2 className="title">Results</h2>
          <FlavourPieChart sessions={results.sessions} />
          <h3 className="title">Results</h3>
          <TastingBarChart sessions={results.sessions} />
        </>
      )}
    </>
  )
}
