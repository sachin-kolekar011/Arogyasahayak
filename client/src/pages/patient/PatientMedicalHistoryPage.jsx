import React from 'react';
import MedicalHistory from '../../components/patient/MedicalHistory';
import DashboardLayout from '../../layouts/DashboardLayout';
import { useAuth } from '../../hooks/useAuth'; // To get current user's ID

const PatientMedicalHistoryPage = () => {
  const { user } = useAuth(); // Get authenticated user
  const patientId = user?.id || 'PAT001'; // Fallback for demo, use actual user ID

  return (
    <DashboardLayout>
      <div className="p-6 bg-gray-50 min-h-full">
        <MedicalHistory patientId={patientId} />
      </div>
    </DashboardLayout>
  );
};

export default PatientMedicalHistoryPage;