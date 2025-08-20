import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/common/Navbar';
import GymList from './components/Gyms/GymList';
import GymDetailsPage from './components/Gyms/GymDetailsPage'; // adjust path based on your structure
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import AdminPage from './pages/AdminPage';
import AdminDashboard from './components/Admin/AdminDashboard';
import ManageGyms from './components/Admin/ManageGyms';
import ManagePrograms from './components/Admin/ManagePrograms';
import ManageEnrollments from './components/Admin/ManageEnrollments';
import ManagePayments from './components/Admin/ManagePayments';
import NotFound from './pages/NotFound';
import ProtectedRoute from './components/common/ProtectedRoute';


const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/gyms" element={<GymList />} />
          <Route path="/gyms/:gymId" element={<GymDetailsPage />} />
          <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute role="admin"><AdminPage /></ProtectedRoute>} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/gyms" element={<ManageGyms />} />
          <Route path="/admin/programs" element={<ManagePrograms />} />
          <Route path="/admin/enrollments" element={<ManageEnrollments />} />
          <Route path="/admin/payments" element={<ManagePayments />} />
          <Route path="/admin" element={<ProtectedRoute allowedRole="admin"><AdminDashboard /></ProtectedRoute>}/>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;