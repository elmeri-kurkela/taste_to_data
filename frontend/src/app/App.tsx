import { Layout } from "./components/layout/Layout";
import { TastingForm } from "./features/tasting/TastingForm";
import { ResultsPage } from "./pages/Results";
import CupIdentification from "./pages/CupIdentification";
import "./styles/App.css";

function App() {
  if (window.location.pathname === "/CupIdentification") {
    return <CupIdentification />;
  }

  // Results is currently selected by path until route handling is introduced.
  const isResultsPage = window.location.pathname === "/results";

  return <Layout>{isResultsPage ? <ResultsPage /> : <TastingForm />}</Layout>;
}

export default App;
