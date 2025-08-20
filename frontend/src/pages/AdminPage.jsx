import React from 'react';
import AdminDashboard from '../components/Admin/AdminDashboard';
import ProtectedRoute from '../components/common/ProtectedRoute';

const AdminPage = () => {
  return (
    <ProtectedRoute adminOnly={true}>
      <AdminDashboard />
    </ProtectedRoute>
  );
};

export default AdminPage;