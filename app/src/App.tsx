import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { LandingPage } from '@/landing/LandingPage';
import { Layout } from '@/components/layout/Layout';
import { Login } from '@/pages/Login';
import { Dashboard } from '@/pages/Dashboard';
import { Alerts } from '@/pages/Alerts';
import { Map } from '@/pages/Map';
import { Council } from '@/pages/Council';
import { Budget } from '@/pages/Budget';
import { Sentiment } from '@/pages/Sentiment';
import { Settings } from '@/pages/Settings';

// Landing Page Wrapper
function LandingWrapper() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  
  const handleEnter = () => {
    if (isAuthenticated) {
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
  };

  return <LandingPage onEnter={handleEnter} />;
}

// Protected Route
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<LandingWrapper />} />
        
        {/* Auth */}
        <Route path="/login" element={<Login />} />
        
        {/* App Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="map" element={<Map />} />
          <Route path="council" element={<Council />} />
          <Route path="budget" element={<Budget />} />
          <Route path="sentiment" element={<Sentiment />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        
        {/* Redirects */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
