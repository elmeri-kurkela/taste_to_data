import { Layout } from "./components/layout/Layout"
import { AppearancePage } from "./pages/Appearance"
import { DetailedDescriptionPage } from "./pages/DetailedDescription"
import { FlavorDescriptionPage } from "./pages/FlavorDescription"
import { ResultsPage } from "./pages/Results"
import { TasterInformationPage } from "./pages/TasterInformation"
import "./styles/App.css"

function App() {
  const path = window.location.pathname

  let page
  switch (path) {
    case "/results":
      page = <ResultsPage />
      break
    case "/appearance":
      page = <AppearancePage />
      break
    case "/flavordescription":
      page = <FlavorDescriptionPage />
      break
    case "/detaileddescription":
      page = <DetailedDescriptionPage />
      break
    case "/":
    case "/tasterinformation":
    default:
      page = <TasterInformationPage />
  }

  return <Layout>{page}</Layout>
}

export default App
