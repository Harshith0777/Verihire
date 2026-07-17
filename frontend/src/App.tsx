import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import RecruiterLayout from './components/RecruiterLayout';

// Recruiter
import RecruiterDashboard from './pages/Recruiter/RecruiterDashboard';
import RecruiterJobs from './pages/Recruiter/RecruiterJobs';
import RecruiterApplicants from './pages/Recruiter/RecruiterApplicants';
import StartHiring from './pages/Recruiter/StartHiring';
import CandidateReport from './pages/Recruiter/CandidateReport';
import Reports from './pages/Recruiter/Reports';

// Candidate
import CandidateLogin from './pages/CandidatePortal/CandidateLogin';
import CandidateJobs from './pages/CandidatePortal/CandidateJobs';
import CandidatePortal from './pages/CandidatePortal';
import CandidateOnboarding from './pages/CandidatePortal/CandidateOnboarding';
import CandidateAssessment from './pages/CandidatePortal/CandidateAssessment';
import CandidateInterview from './pages/CandidatePortal/CandidateInterview';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        {/* Recruiter Routes wrapped in RecruiterLayout */}
        <Route element={<RecruiterLayout />}>
          <Route path="/recruiter" element={<Navigate to="/recruiter/dashboard" replace />} />
          <Route path="/recruiter/dashboard" element={<RecruiterDashboard />} />
          <Route path="/recruiter/jobs" element={<RecruiterJobs />} />
          <Route path="/recruiter/applicants" element={<RecruiterApplicants />} />
          <Route path="/start-hiring" element={<StartHiring />} />
          <Route path="/recruiter/candidates/:id" element={<CandidateReport />} />
          <Route path="/recruiter/report" element={<Reports />} />
        </Route>

        {/* Candidate Routes */}
        <Route path="/candidate/login" element={<CandidateLogin />} />
        <Route path="/candidate/jobs" element={<CandidateJobs />} />
        <Route path="/candidate/portal" element={<CandidatePortal />} />
        <Route path="/candidate/onboarding" element={<CandidateOnboarding />} />
        <Route path="/candidate/assessment" element={<CandidateAssessment />} />
        <Route path="/candidate/interview" element={<CandidateInterview />} />
      </Routes>
    </Router>
  );
}

export default App;
