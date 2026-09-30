import SpiderChart from "../components/RadarChart";
import "../styles/App.css";

export const ResultsPage = () => {
  return (
    <div className="resultDiv">
      <h1 className="title">Results</h1>
      <SpiderChart />
    </div>
  );
};
