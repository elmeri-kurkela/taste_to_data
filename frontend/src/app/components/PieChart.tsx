import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts"
import type { TastingSessionResult } from "../types/tastingSessionResult"

type FlavourPieChartProps = {
  sessions: TastingSessionResult[]
}

// Placeholder chart values remain until the detail counts are mapped.
const data = [
  // Temporary chart data; these values will eventually come from tasting results.
  { name: "Citrus", value: 5, color: "#F5E40B" },
  { name: "Hapan", value: 15, color: "#f2ba40" },
  { name: "Kukkamainen", value: 25, color: "#a964ee" },
  {
    name: "Karamellimainen",
    value: 55,
    color: "#4135e6",
  },
]

const FlavourPieChart = ({ sessions }: FlavourPieChartProps) => {
  if (sessions.length === 0) return null

  return (
    <div style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            dataKey="value"
            data={data}
            fill="#000000"
            label={({ name, percent }) =>
              `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`
            }
          >
            {data.map((entry) => (
              <Cell
                key={entry.name}
                fill={entry.color}
                stroke="#000000"
                strokeWidth={2}
              />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export default FlavourPieChart
