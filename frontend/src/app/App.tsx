import { Layout } from "./components/layout/Layout"
import { TastingForm } from "./features/tasting/TastingForm"
import { ResultsPage } from "./pages/Results"
import "./styles/App.css"

function App() {
  const isResultsPage = window.location.pathname === "/results"

  return <Layout>{isResultsPage ? <ResultsPage /> : <TastingForm />}</Layout>
}

export default App
