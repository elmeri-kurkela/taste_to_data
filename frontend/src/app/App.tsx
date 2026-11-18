import { Layout } from "./components/layout/Layout"
import { AppearancePage } from "./pages/Appearance"
import { DetailedDescriptionPage } from "./pages/DetailedDescription"
import { FlavorDescriptionPage } from "./pages/FlavorDescription"
import { ResultsPage } from "./pages/Results"
import { TasterInformationPage } from "./pages/TasterInformation"
import "./styles/App.css"

function App() {
  // Results is currently selected by path until route handling is introduced.
  const isResultsPage = window.location.pathname === "/results"

  return <Layout>{isResultsPage ? <ResultsPage /> : <TastingForm />}</Layout>
  const path = window.location.pathname

  let page
  if (path === "/results") {
    page = <ResultsPage />
  } else if (path === "/tasterinformation" || path === "/") {
    page = <TasterInformationPage />
  } else if (path === "/appearance") {
    page = <AppearancePage />
  } else if (path === "/flavordescription") {
    page = <FlavorDescriptionPage />
  } else if (path === "/detaileddescription") {
    page = <DetailedDescriptionPage />
  } else {
    page = <TasterInformationPage />
  }

  return <Layout>{page}</Layout>
}

export default App
