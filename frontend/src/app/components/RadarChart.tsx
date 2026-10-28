import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";

const SpiderChart = () => {
  // Placeholder values until the selected tasting session is fetched.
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
