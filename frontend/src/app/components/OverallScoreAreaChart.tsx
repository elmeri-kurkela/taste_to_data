import {
  Area,
  AreaChart,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  createHorizontalChart,
} from "recharts";
import type { TastingSessionResult } from "../types/tastingSessionResult";

type OverallScoreDatum = {
  taster: string;
  overall: number;
};

type OverallScoreAreaChartProps = {
  sessions: TastingSessionResult[];
  isAnimationActive?: boolean;
};

const Typed = createHorizontalChart<OverallScoreDatum, string, number>()({
  Area,
  AreaChart,
  XAxis,
  YAxis,
  Tooltip,
});

const OverallScoreAreaChart = ({
  sessions,
  isAnimationActive = true,
}: OverallScoreAreaChartProps) => {
  const entriesByTaster = new Map<string, number>();
  const data: OverallScoreDatum[] = sessions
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
    return <p role="status">No overall scores are available.</p>;
  }

  return (
    <Typed.AreaChart
      style={{
        width: "100%",
        maxWidth: "700px",
        maxHeight: "70vh",
        aspectRatio: 1.618,
        margin: "0 auto",
      }}
      responsive
      data={data}
      margin={{ top: 10, right: 0, left: 0, bottom: 0 }}
    >
      <defs>
        <linearGradient id="colorOverall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="#1e00ff" stopOpacity={0.8} />
          <stop offset="95%" stopColor="#1e00ff" stopOpacity={0} />
        </linearGradient>
      </defs>
      <CartesianGrid />
      <Typed.XAxis dataKey="taster" />
      <Typed.YAxis width="auto" domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} />
      <Tooltip />
      <Typed.Area
        type="monotone"
        dataKey="overall"
        name="Overall score"
        stroke="#1e00ff"
        activeDot={{ stroke: "#1e00ff" }}
        fillOpacity={1}
        fill="url(#colorOverall)"
        isAnimationActive={isAnimationActive}
        animationBegin={200}
        animationDuration={1300}
      />
    </Typed.AreaChart>
  );
};

export default OverallScoreAreaChart;
