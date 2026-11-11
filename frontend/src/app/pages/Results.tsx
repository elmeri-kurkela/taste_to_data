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
  const [selectedDate, setSelectedDate] = useState("")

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

  const sessions = results.status === "ready" ? results.sessions : []
  const availableDates = Array.from(
    new Set(sessions.map((session) => session.date_record.slice(0, 10))),
  ).sort((first, second) => second.localeCompare(first))
  const visibleSessions = selectedDate
    ? sessions.filter(
        (session) => session.date_record.slice(0, 10) === selectedDate,
      )
    : sessions

  return (
    <main className="page results-page">
      <h1 className="title">Results</h1>
      {results.status === "loading" && <p role="status">Loading results…</p>}
      {results.status === "error" && <p role="alert">{results.message}</p>}
      {results.status === "empty" && (
        <p role="status">No tasting results are available yet.</p>
      )}
      {results.status === "ready" && (
        <>
          <div className="results-filter">
            <label htmlFor="tasting-date">Tasting date</label>
            <input
              type="date"
              id="tasting-date"
              value={selectedDate}
              min={availableDates.at(-1)}
              max={availableDates[0]}
              onChange={(event) => setSelectedDate(event.target.value)}
            />
            <button
              type="button"
              onClick={() => setSelectedDate("")}
              disabled={!selectedDate}
            >
              All dates
            </button>
          </div>
          {visibleSessions.length === 0 ? (
            <p role="status">No tasting session is available for this date.</p>
          ) : (
            <>
              <SpiderChart sessions={visibleSessions} />
              <h2 className="title">Results</h2>
              <FlavourPieChart sessions={visibleSessions} />
              <h3 className="title">Results</h3>
              <TastingBarChart sessions={visibleSessions} />
            </>
          )}
        </>
      )}
    </main>
  )
}
