import { Navigate, Route, Routes } from "react-router-dom"
import { Layout } from "./components/layout/Layout"
import { AppearancePage } from "./pages/Appearance"
import CupIdentification from "./pages/CupIdentification"
import { DetailedDescriptionPage } from "./pages/DetailedDescription"
import { FlavorDescriptionPage } from "./pages/FlavorDescription"
import { LoginPage } from "./pages/login"
import { ResultsPage } from "./pages/Results"
import { TasterInformationPage } from "./pages/TasterInformation"
import { ProtectedRoute } from "./components/ProtectedRoute"
import "./styles/App.css"

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route
          path="/cup-identification"
          element={
            <ProtectedRoute>
              <CupIdentification />
            </ProtectedRoute>
          }
        />
        <Route path="/tasterinformation" element={<TasterInformationPage />} />
        <Route path="/appearance" element={<AppearancePage />} />
        <Route path="/flavordescription" element={<FlavorDescriptionPage />} />
        <Route path="/detaileddescription" element={<DetailedDescriptionPage />} />
        <Route path="*" element={<Navigate to="/tasterinformation" replace />} />
      </Routes>
    </Layout>
  )
}

export default App;
