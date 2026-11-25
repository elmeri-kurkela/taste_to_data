import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { TastingSessionResult } from "../types/tastingSessionResult";

type OverallScoreBarChartProps = {
  sessions: TastingSessionResult[];
};

const OverallScoreBarChart = ({ sessions }: OverallScoreBarChartProps) => {
  const entriesByTaster = new Map<string, number>();
  const data = sessions
    .filter((session) => session.overall !== null)
    .slice()
    .sort(
      (first, second) =>
        first.taster_name.localeCompare(second.taster_name) ||
        first.session_id - second.session_id,
    )
    .map((session) => {
      const entryNumber = (entriesByTaster.get(session.taster_name) ?? 0) + 1;
      entriesByTaster.set(session.taster_name, entryNumber);

      return {
        taster: `${session.taster_name} #${entryNumber}`,
        overall: session.overall!.overall_tasting,
      };
    });

  if (data.length === 0) {
    return <p role="status">Kokonaisarvosanoja ei saaatavilla.</p>;
  }

  return (
    <BarChart
      style={{
        width: "100%",
        maxWidth: "700px",
        maxHeight: "70vh",
        aspectRatio: 1.618,
        margin: "0 auto",
      }}
      responsive
      data={data}
      margin={{
        top: 5,
        right: 0,
        left: 0,
        bottom: 5,
      }}
    >
      <CartesianGrid />
      <XAxis dataKey="taster" />
      <YAxis width="auto" domain={[0, 5]} ticks={[0, 1, 2, 3, 4, 5]} />
      <Tooltip />
      <Legend />
      <Bar
        dataKey="overall"
        name="Kokonaisarvosana"
        fill="#1e00ff"
        radius={[10, 10, 0, 0]}
      />
    </BarChart>
  );
};

export default OverallScoreBarChart;
