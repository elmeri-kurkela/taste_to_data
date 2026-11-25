import { Layout } from "./components/layout/Layout";
import { ResultsPage } from "./pages/Results";
import "./styles/App.css";
import { TasterInformationPage } from "./pages/TasterInformation";
import { AppearancePage } from "./pages/Appearance";
import { FlavorDescriptionPage } from "./pages/FlavorDescription";
import { DetailedDescriptionPage } from "./pages/DetailedDescription";

function App() {
  const path = window.location.pathname;

  let page;
  if (path === "/results") {
    page = <ResultsPage />;
  } else if (path === "/tasterinformation") {
    page = <TasterInformationPage />;
  } else if (path === "/appearance") {
    page = <AppearancePage />;
  } else if (path === "/flavordescription") {
    page = <FlavorDescriptionPage />;
  } else if (path === "/detaileddescription") {
    page = <DetailedDescriptionPage />;
  } else {
    page = <TasterInformationPage />;
  }

  return <Layout>{page}</Layout>;
}

export default App;
