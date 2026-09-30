import TastingBarChart from "../components/BarChart"
import FlavourPieChart from "../components/PieChart"
import SpiderChart from "../components/RadarChart"
import "../styles/App.css"

/* TODO: Make site responsive */
export const ResultsPage = () => {
  return (
    <div className="resultDiv">
      <h1 className="title">Results</h1>
      <SpiderChart />
      <h2 className="title">Results</h2>
      <FlavourPieChart />
      <h3 className="title">Results</h3>
      <TastingBarChart />
    </div>
  )
}
