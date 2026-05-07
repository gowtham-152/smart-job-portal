import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import JobListings from './pages/JobListings';
import PostJob from './pages/PostJob';
import JobApplicants from './pages/JobApplicants';
import ApplyJob from './pages/ApplyJob';
import './index.css';

const ProtectedRoute = ({ children, requiredRole }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (requiredRole && user.role !== requiredRole) return <Navigate to="/dashboard" />;
  
  return children;
};

const AppContent = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 flex flex-col">
      <Navbar />
      <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/jobs" element={<JobListings />} />
            
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/post-job" 
              element={
                <ProtectedRoute requiredRole="ROLE_RECRUITER">
                  <PostJob />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/job/:jobId/applicants" 
              element={
                <ProtectedRoute requiredRole="ROLE_RECRUITER">
                  <JobApplicants />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/job/:jobId/apply" 
              element={
                <ProtectedRoute requiredRole="ROLE_CANDIDATE">
                  <ApplyJob />
                </ProtectedRoute>
              } 
            />
          </Routes>
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
