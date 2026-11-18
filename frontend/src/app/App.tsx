import { Layout } from "./components/layout/Layout";
import { TastingForm } from "./features/tasting/TastingForm";
import { ResultsPage } from "./pages/Results";
import "./styles/App.css";
import { TasterInformationPage } from "./pages/TasterInformation";
import { AppearancePage } from "./pages/Appearance";
import { FlavorDescriptionPage } from "./pages/FlavorDescription";
import { DetailedDescriptionPage } from "./pages/DetailedDescription";

function App() {
  // Results is currently selected by path until route handling is introduced.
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
    page = <TastingForm />;
  }

  return <Layout>{page}</Layout>;
}

export default App;
