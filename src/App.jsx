import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import AiBot from './components/AiBot';
import VoiceNavigator from './components/VoiceNavigator';
import LanguageSelectionPage from './pages/LanguageSelectionPage';
import LoginPage from './pages/LoginPage';
import RoleSelectionPage from './pages/RoleSelectionPage';
import WorkerDashboard from './pages/WorkerDashboard';
import CustomerDashboard from './pages/CustomerDashboard';
import WorkerProfilePage from './pages/WorkerProfilePage';
import JobListingPage from './pages/JobListingPage';
import PostJobPage from './pages/PostJobPage';
import JobDetailsPage from './pages/JobDetailsPage';
import JobTrackingPage from './pages/JobTrackingPage';
import RatingPage from './pages/RatingPage';
import ScoreUpdatePage from './pages/ScoreUpdatePage';
import LearnEarnPage from './pages/LearnEarnPage';
import ProfilePage from './pages/ProfilePage';
import AiAssessmentPage from './pages/AiAssessmentPage';
import WorkProofPage from './pages/WorkProofPage';

function AppRoutes() {
  const { role, isLoggedIn } = useApp();

  // ── Not Logged In ──
  // User must complete Language -> Role -> Login
  if (!isLoggedIn) {
    return (
      <Routes>
        <Route path="/"            element={<LanguageSelectionPage />} />
        <Route path="/select-role" element={<RoleSelectionPage />} />
        <Route path="/login"       element={<LoginPage />} />
        {/* Any other path → start at Language Selection */}
        <Route path="*"            element={<Navigate to="/" replace />} />
      </Routes>
    );
  }

  // ── Logged In → full app ──
  return (
    <>
      <Routes>
        {/* Worker */}
        <Route path="/worker"              element={<WorkerDashboard />} />
        <Route path="/jobs"                element={<JobListingPage />} />
        <Route path="/job/:id"             element={<JobDetailsPage />} />
        <Route path="/proof"               element={<WorkProofPage />} />
        <Route path="/learn"               element={<LearnEarnPage />} />
        <Route path="/ai-assessment"       element={<AiAssessmentPage />} />

        {/* Customer / Employer */}
        <Route path="/customer"            element={<CustomerDashboard />} />
        <Route path="/my-jobs"             element={<JobListingPage />} />
        <Route path="/post-job"            element={<PostJobPage />} />
        <Route path="/job-details/:id"     element={<JobDetailsPage />} />

        {/* Shared */}
        <Route path="/worker-profile/:id"  element={<WorkerProfilePage />} />
        <Route path="/profile"             element={<ProfilePage />} />
        <Route path="/job-tracking/:id"    element={<JobTrackingPage />} />
        <Route path="/rate/:id"            element={<RatingPage />} />
        <Route path="/score-update/:id"    element={<ScoreUpdatePage />} />
        
        {/* User is logged in, but tries to access login/role again → go to dashboard */}
        <Route path="/login"               element={<Navigate to={role === 'worker' || role === 'employer' ? '/worker' : '/customer'} replace />} />
        <Route path="/select-role"         element={<Navigate to={role === 'worker' || role === 'employer' ? '/worker' : '/customer'} replace />} />

        {/* Default → correct dashboard */}
        <Route path="*" element={<Navigate to={role === 'worker' || role === 'employer' ? '/worker' : '/customer'} replace />} />
      </Routes>
      <AiBot />
      <VoiceNavigator />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  );
}
