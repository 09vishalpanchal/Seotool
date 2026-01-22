import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import AiDetector from './pages/AiDetector';
import Humanizer from './pages/Humanizer';
import KeywordResearch from './pages/KeywordResearch';
import SeoAudit from './pages/SeoAudit';
import ContentIdeas from './pages/ContentIdeas';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Pricing from './pages/Pricing';
import AdminDashboard from './pages/AdminDashboard';
import { AuthProvider, useAuth } from './context/AuthContext';

// Helper for SEO Titles
const PageTitle = ({ title }: { title: string }) => {
  useEffect(() => {
    document.title = `${title} | SEO Nexus`;
  }, [title]);
  return null;
};

// Protected Route Component
const ProtectedRoute = ({ children }: { children: React.ReactElement }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

// Premium Route Component (Locks content if free plan)
const PremiumRoute = ({ children }: { children: React.ReactElement }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  
  if (user.subscription.plan === 'free') {
    return <Navigate to="/pricing" replace />;
  }
  return children;
};

// Admin Route Component
const AdminRoute = ({ children }: { children: React.ReactElement }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!user || !user.isAdmin) return <Navigate to="/" replace />;
  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<><PageTitle title="Login" /><Login /></>} />
      <Route path="/signup" element={<><PageTitle title="Signup" /><Signup /></>} />
      
      <Route path="/" element={<ProtectedRoute><><PageTitle title="Dashboard" /><Dashboard /></></ProtectedRoute>} />
      
      {/* Free Plan allows access to Audit page (limit logic is inside the component) */}
      <Route path="/audit" element={<ProtectedRoute><><PageTitle title="SEO Audit" /><SeoAudit /></></ProtectedRoute>} />
      
      {/* Premium Tools - Redirect to Pricing if free */}
      <Route path="/detector" element={<PremiumRoute><><PageTitle title="AI Detector" /><AiDetector /></></PremiumRoute>} />
      <Route path="/humanizer" element={<PremiumRoute><><PageTitle title="Humanizer" /><Humanizer /></></PremiumRoute>} />
      <Route path="/keywords" element={<PremiumRoute><><PageTitle title="Keyword Research" /><KeywordResearch /></></PremiumRoute>} />
      <Route path="/content-ideas" element={<PremiumRoute><><PageTitle title="Content Ideas" /><ContentIdeas /></></PremiumRoute>} />
      
      <Route path="/pricing" element={<><PageTitle title="Pricing" /><Pricing /></>} />
      
      <Route path="/admin" element={<AdminRoute><><PageTitle title="Admin" /><AdminDashboard /></></AdminRoute>} />
      
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <Layout>
          <AppRoutes />
        </Layout>
      </HashRouter>
    </AuthProvider>
  );
};

export default App;