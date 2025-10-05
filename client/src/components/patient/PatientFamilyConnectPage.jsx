import React from 'react';
import FamilyConnect from '../../components/patient/FamilyConnect';
import DashboardLayout from '../../layouts/DashboardLayout';
import { useAuth } from '../../hooks/useAuth'; // To get current user's ID

const PatientFamilyConnectPage = () => {
  const { user } = useAuth();
  const patientId = user?.id || 'PAT001'; // Fallback for demo

  return (
    <DashboardLayout>
      <div className="p-6 bg-gray-50 min-h-full">
        <FamilyConnect patientId={patientId} />
      </div>
    </DashboardLayout>
  );
};

export default PatientFamilyConnectPage;