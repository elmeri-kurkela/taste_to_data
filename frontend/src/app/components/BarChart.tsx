import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import type { TastingSessionResult } from "../types/tastingSessionResult"

type TastingBarChartProps = {
  sessions: TastingSessionResult[]
}

// Placeholder chart values remain until the bar chart comparison is defined.
const data = [
  // Temporary chart data until results are loaded from the API.
  { label: "Taster 1", x: 42, y: 28 },
  { label: "Taster 2", x: 35, y: 46 },
  { label: "Taster 3", x: 58, y: 39 },
  { label: "Taster 4", x: 72, y: 64 },
]

const TastingBarChart = ({ sessions }: TastingBarChartProps) => {
  if (sessions.length === 0) return null

  return (
    <BarChart
      style={{
        width: "100%",
        maxWidth: "700px",
        maxHeight: "70vh",
        aspectRatio: 1.618,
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
      <XAxis dataKey="label" />
      <YAxis width="auto" />
      <Tooltip />
      <Legend />
      <Bar dataKey="x" fill="#1e00ff" radius={[10, 10, 0, 0]} />
      <Bar dataKey="y" fill="#746afb" radius={[10, 10, 0, 0]} />
    </BarChart>
  )
}

export default TastingBarChart
