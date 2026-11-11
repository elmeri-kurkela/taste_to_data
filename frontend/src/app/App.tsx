import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { TastingForm } from "./features/tasting/TastingForm";
import { ResultsPage } from "./pages/Results";
import { LoginPage } from "./pages/login";
import "./styles/App.css";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<TastingForm />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
