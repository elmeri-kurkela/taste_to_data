import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts"
import type { TastingSessionResult } from "../types/tastingSessionResult"

type FlavourPieChartProps = {
  sessions: TastingSessionResult[]
}

const colors = [
  "#F5E40B",
  "#f2ba40",
  "#a964ee",
  "#4135e6",
  "#49a078",
  "#e76f51",
  "#4895ef",
  "#f28482",
  "#577590",
  "#90be6d",
]

const FlavourPieChart = ({ sessions }: FlavourPieChartProps) => {
  const descriptorKeys = new Set(
    sessions.flatMap((session) =>
      session.detailed_des === null ? [] : Object.keys(session.detailed_des),
    ),
  )
  const data = Array.from(descriptorKeys)
    .map((key) => ({
      name: key.replaceAll("_", " "),
      value: sessions.filter(
        (session) => session.detailed_des?.[key] === true,
      ).length,
    }))
    .filter((entry) => entry.value > 0)
    .sort((first, second) => second.value - first.value)
    .map((entry, index) => ({
      ...entry,
      color: colors[index % colors.length],
    }))

  if (data.length === 0) {
    return <p role="status">No descriptors were selected.</p>
  }

  return (
    <div style={{ width: "100%", maxWidth: "700px", height: 300, margin: "0 auto" }}>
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
