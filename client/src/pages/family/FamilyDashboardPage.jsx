import React from 'react';
import FamilyDashboard from '../../components/family/FamilyDashboard';
import DashboardLayout from '../../layouts/DashboardLayout';
import { useAuth } from '../../hooks/useAuth'; // To get current user's ID

const FamilyDashboardPage = () => {
  const { user } = useAuth();
  const familyMemberId = user?.id || 'FAM001'; // Fallback for demo

  return (
    <DashboardLayout>
      <FamilyDashboard familyMemberId={familyMemberId} />
    </DashboardLayout>
  );
};

export default FamilyDashboardPage;