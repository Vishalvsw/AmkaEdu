import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { UserRole } from './types';

// Layouts
import PublicLayout from './components/Layout/PublicLayout';
import AdminLayout from './components/Layout/AdminLayout';
import AgentLayout from './components/Layout/AgentLayout';
import StudentLayout from './components/Layout/StudentLayout';

// Public Pages
import Home from './pages/public/Home';
import Login from './pages/public/Login';
import Courses from './pages/public/Courses';
import About from './pages/public/About';
import Contact from './pages/public/Contact';
import AgentSignup from './pages/public/AgentSignup';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminStudents from './pages/admin/AdminStudents';
import AdminAgents from './pages/admin/AdminAgents';
import AdminFinance from './pages/admin/AdminFinance';
import AdminSettings from './pages/admin/AdminSettings';

// Agent Pages
import AgentDashboard from './pages/agent/AgentDashboard';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import ApplicationForm from './pages/student/ApplicationForm';

const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
  </div>
);

const ProtectedRoute = ({ children, allowedRoles }: { children: React.ReactNode; allowedRoles?: UserRole[] }) => {
  const { isAuthenticated, user, loading } = useAuth();
  if (loading) return <LoadingSpinner />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (allowedRoles && user && !allowedRoles.includes(user.role)) return <Navigate to="/" replace />;
  return <>{children}</>;
};

const RoleBasedRedirect = () => {
  const { isAuthenticated, user, loading } = useAuth();
  if (loading) return <LoadingSpinner />;
  if (!isAuthenticated) return <Navigate to="/" replace />;
  if (user?.role === UserRole.ADMIN) return <Navigate to="/admin/dashboard" replace />;
  if (user?.role === UserRole.AGENT) return <Navigate to="/agent/dashboard" replace />;
  return <Navigate to="/student/dashboard" replace />;
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Website Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/agent-signup" element={<AgentSignup />} />
          </Route>

          {/* Admin Dashboard Routes */}
          <Route element={<AdminLayout />}>
            <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={[UserRole.ADMIN]}><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/students" element={<ProtectedRoute allowedRoles={[UserRole.ADMIN]}><AdminStudents /></ProtectedRoute>} />
            <Route path="/admin/agents" element={<ProtectedRoute allowedRoles={[UserRole.ADMIN]}><AdminAgents /></ProtectedRoute>} />
            <Route path="/admin/finance" element={<ProtectedRoute allowedRoles={[UserRole.ADMIN]}><AdminFinance /></ProtectedRoute>} />
            <Route path="/admin/settings" element={<ProtectedRoute allowedRoles={[UserRole.ADMIN]}><AdminSettings /></ProtectedRoute>} />
          </Route>

          {/* Agent Dashboard Routes */}
          <Route element={<AgentLayout />}>
            <Route path="/agent/dashboard" element={<ProtectedRoute allowedRoles={[UserRole.AGENT]}><AgentDashboard /></ProtectedRoute>} />
          </Route>

          {/* Student Dashboard Routes */}
          <Route element={<StudentLayout />}>
            <Route path="/student/dashboard" element={<ProtectedRoute allowedRoles={[UserRole.STUDENT]}><StudentDashboard /></ProtectedRoute>} />
            <Route path="/student/apply" element={<ProtectedRoute allowedRoles={[UserRole.STUDENT]}><ApplicationForm /></ProtectedRoute>} />
          </Route>

          {/* Redirects */}
          <Route path="/dashboard" element={<RoleBasedRedirect />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
