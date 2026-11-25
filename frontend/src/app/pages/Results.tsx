import { useEffect, useState } from "react";
import { Box, Select, Input, Button } from "@chakra-ui/react";
import { ChartContainer } from "../ui/ChartContainer";
import TastingBarChart from "../components/BarChart";
import FlavourPieChart from "../components/PieChart";
import SpiderChart from "../components/RadarChart";
import "../styles/App.css";
import type { TastingSessionResult } from "../types/tastingSessionResult";
import OverallScoreBarChart from "../components/OverallScoreChart";

type ResultsState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "empty" }
  | { status: "ready"; sessions: TastingSessionResult[] };

const glassLabels = "ABCDEFGHIJKL".split("");

const normalizeGlass = (glass: string | null) => {
  if (!glass) return null;
  if (glassLabels.includes(glass)) return glass;

  const legacyNumber = Number(glass);
  return Number.isInteger(legacyNumber) &&
    legacyNumber >= 1 &&
    legacyNumber <= 12
    ? glassLabels[legacyNumber - 1]
    : null;
};

export const ResultsPage = () => {
  const [results, setResults] = useState<ResultsState>({ status: "loading" });
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedGlass, setSelectedGlass] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchResults = async () => {
      try {
        const response = await fetch("/api/tasting-sessions", {
          credentials: "include",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Results could not be loaded. Please try again.");
        }

        const sessions: unknown = await response.json();
        if (!Array.isArray(sessions)) {
          throw new Error("The server returned invalid results data.");
        }

        setResults(
          sessions.length === 0
            ? { status: "empty" }
            : {
                status: "ready",
                sessions: sessions as TastingSessionResult[],
              },
        );
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        setResults({
          status: "error",
          message:
            error instanceof Error
              ? error.message
              : "Results could not be loaded. Please try again.",
        });
      }
    };

    void fetchResults();

    return () => controller.abort();
  }, []);

  const sessions = results.status === "ready" ? results.sessions : [];
  const availableDates = Array.from(
    new Set(sessions.map((session) => session.date_record.slice(0, 10))),
  ).sort((first, second) => second.localeCompare(first));
  const availableGlasses = Array.from(
    new Set(
      sessions.flatMap((session) => {
        const glass = normalizeGlass(session.glass);
        return glass ? [glass] : [];
      }),
    ),
  ).sort();
  const visibleSessions = sessions.filter(
    (session) =>
      (!selectedDate || session.date_record.slice(0, 10) === selectedDate) &&
      (!selectedGlass || normalizeGlass(session.glass) === selectedGlass),
  );

  return (
    <div className="page results-page">
      <h1 className="title">Tulokset</h1>
      {results.status === "loading" && (
        <p role="status">Tuloksia ladataan...</p>
      )}
      {results.status === "error" && <p role="alert">{results.message}</p>}
      {results.status === "empty" && (
        <p role="status">Tuloksia ei saatavilla.</p>
      )}
      {results.status === "ready" && (
        <>
          <Box className="results-filter">
            <label htmlFor="tasting-date">Maistelun päivämäärä</label>
            <Input
              type="date"
              id="tasting-date"
              value={selectedDate}
              min={availableDates.at(-1)}
              max={availableDates[0]}
              onChange={(event) => setSelectedDate(event.target.value)}
              borderColor="#c8c8c8"
            />
            <Button
              type="button"
              onClick={() => setSelectedDate("")}
              disabled={!selectedDate}
              flexShrink={0}
              width="auto"
              fontWeight="normal"
              variant="outline"
              borderColor="#c8c8c8"
            >
              Kaikki päivämäärät
            </Button>
            <Select
              id="tasting-glass"
              value={selectedGlass}
              onChange={(event) => setSelectedGlass(event.target.value)}
              borderColor="#c8c8c8"
            >
              <option value="">Kaikki tuotteet</option>
              {availableGlasses.map((glass) => (
                <option key={glass} value={glass}>
                  Glass {glass}
                </option>
              ))}
            </Select>
          </Box>
          {visibleSessions.length === 0 ? (
            <p role="status">Ei maistelukertoja näillä suodattimilla.</p>
          ) : (
            <>
              <ChartContainer text="Maun Kuvaus">
                <SpiderChart sessions={visibleSessions} />
              </ChartContainer>

              <ChartContainer text="Tarkentava Kuvaus">
                <FlavourPieChart sessions={visibleSessions} />
              </ChartContainer>

              <ChartContainer text="Ulkonäkö">
                <TastingBarChart sessions={visibleSessions} />
              </ChartContainer>
            
              <OverallScoreBarChart sessions={visibleSessions} />
            </>
          )}
        </>
      )}
    </div>
  );
};
