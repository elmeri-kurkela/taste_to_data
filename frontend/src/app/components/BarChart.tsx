import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

const data = [
  { label: "Citrus", x: 42, y: 28 },
  { label: "Hapan", x: 35, y: 46 },
  { label: "Kukkamainen", x: 58, y: 39 },
  { label: "Karamellimainen", x: 72, y: 64 },
]

const TastingBarChart = () => {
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
      <Bar dataKey="x" radius={[10, 10, 0, 0]} />
      <Bar dataKey="y" radius={[10, 10, 0, 0]} />
    </BarChart>
  )
}

export default TastingBarChart
