import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import type { TastingSessionResult } from "../types/tastingSessionResult";

type SpiderChartProps = {
  sessions: TastingSessionResult[];
};

const SpiderChart = ({ sessions }: SpiderChartProps) => {
  if (sessions.length === 0) return null;

  // Placeholder values remain until the flavor metrics are mapped.
  const data = [
    { category: "Sweetness", value: 8 },
    { category: "Acidity", value: 5 },
    { category: "Bitterness", value: 3 },
    { category: "Moiiii", value: 7 },
    { category: "Aroma", value: 9 },
  ];

  return (
    <div className="radar-container">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data}>
          <PolarGrid />
          <PolarAngleAxis dataKey="category" />

          <PolarRadiusAxis domain={[0, 10]} />

          <Radar
            dataKey="value"
            fill="#FFDF3F"
            fillOpacity={0.5}
            stroke="#000000"
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SpiderChart;
