import React from 'react';
import PatientProfile from '../../components/patient/PatientProfile';
import DashboardLayout from '../../layouts/DashboardLayout';
import { useAuth } from '../../hooks/useAuth'; // To get current user's ID

const PatientProfilePage = () => {
  const { user } = useAuth();
  const userId = user?.id || 'PAT001'; // Fallback for demo

  return (
    <DashboardLayout>
      <div className="p-6 bg-gray-50 min-h-full">
        <PatientProfile userId={userId} />
      </div>
    </DashboardLayout>
  );
};

export default PatientProfilePage;