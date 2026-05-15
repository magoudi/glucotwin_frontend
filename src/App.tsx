import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from './components/ProtectedRoute'
import { PublicOnlyRoute } from './components/PublicOnlyRoute'
import { AdaptationPage } from './pages/AdaptationPage'
import { AIModelsPage } from './pages/AIModelsPage'
import { AnalyticsPage } from './pages/AnalyticsPage'
import { BasalPlanPage } from './pages/BasalPlanPage'
import { BolusPredictionPage } from './pages/BolusPredictionPage'
import { CreateAccountPage } from './pages/CreateAccountPage'
import { DashboardPage } from './pages/DashboardPage'
import { FoodPortionRecommendationPage } from './pages/FoodPortionRecommendationPage'
import { ForgotPasswordPage } from './pages/ForgotPasswordPage'
import { LandingPage } from './pages/LandingPage'
import { LoginPage } from './pages/LoginPage'
import { ProfileDetailsPage } from './pages/ProfileDetailsPage'
import { TwinSimulatorPage } from './pages/TwinSimulatorPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route element={<PublicOnlyRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/create-account" element={<CreateAccountPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/adaptation" element={<AdaptationPage />} />
          <Route path="/ai-models" element={<AIModelsPage />} />
          <Route path="/bolus-prediction" element={<BolusPredictionPage />} />
          <Route path="/what-if-simulator" element={<TwinSimulatorPage />} />
          <Route path="/basal-schedule" element={<BasalPlanPage />} />
          <Route path="/food-portion" element={<FoodPortionRecommendationPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/profile" element={<ProfileDetailsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
