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

const TastingBarChart = ({ sessions }: TastingBarChartProps) => {
  const ratingsByTaster = new Map<
    string,
    { sweetness: number; bitterness: number; count: number }
  >()

  for (const session of sessions) {
    if (session.flavor === null) continue

    const ratings = ratingsByTaster.get(session.taster_name) ?? {
      sweetness: 0,
      bitterness: 0,
      count: 0,
    }
    ratings.sweetness += session.flavor.sweetness
    ratings.bitterness += session.flavor.bitterness
    ratings.count += 1
    ratingsByTaster.set(session.taster_name, ratings)
  }

  const data = Array.from(ratingsByTaster, ([taster, ratings]) => ({
    taster,
    sweetness: Number((ratings.sweetness / ratings.count).toFixed(1)),
    bitterness: Number((ratings.bitterness / ratings.count).toFixed(1)),
  })).sort((first, second) => first.taster.localeCompare(second.taster))

  if (data.length === 0) {
    return <p role="status">No flavor ratings are available.</p>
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
      <YAxis width="auto" />
      <Tooltip />
      <Legend />
      <Bar
        dataKey="sweetness"
        name="Sweetness"
        fill="#1e00ff"
        radius={[10, 10, 0, 0]}
      />
      <Bar
        dataKey="bitterness"
        name="Bitterness"
        fill="#746afb"
        radius={[10, 10, 0, 0]}
      />
    </BarChart>
  )
}

export default TastingBarChart
