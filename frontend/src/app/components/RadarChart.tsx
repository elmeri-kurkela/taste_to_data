import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";
import type { TastingSessionResult } from "../types/tastingSessionResult";

type SpiderChartProps = {
  sessions: TastingSessionResult[];
};

const flavorMetrics = [
  { key: "sweetness", category: "Makeus" },
  { key: "bitterness", category: "Katkeruus" },
  { key: "maltiness", category: "Maltaisuus" },
  { key: "hop_aroma", category: "Humalan aromi" },
  { key: "richness", category: "Täyteläisyys" },
  { key: "fruitiness", category: "Hedelmäisyys" },
] as const;

const SpiderChart = ({ sessions }: SpiderChartProps) => {
  const data = flavorMetrics.flatMap(({ key, category }) => {
    const ratings = sessions.flatMap((session) =>
      session.flavor === null ? [] : [session.flavor[key]],
    );

    if (ratings.length === 0) return [];

    const average =
      ratings.reduce((total, rating) => total + rating, 0) / ratings.length;
    return [{ category, value: Number(average.toFixed(1)) }];
  });

  if (data.length === 0) {
    return <p role="status">No flavor ratings are available.</p>;
  }

  return (
    <div className="radar-container">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="80%">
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
