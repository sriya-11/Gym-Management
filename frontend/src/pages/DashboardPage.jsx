import React from 'react';
import MemberDashboard from '../components/Dashboard/MemberDashboard';
import ProtectedRoute from '../components/common/ProtectedRoute';

const DashboardPage = () => {
  return (
    <ProtectedRoute>
      <MemberDashboard />
    </ProtectedRoute>
  );
};

export default DashboardPage;