import React from 'react';
import DoctorDashboard from '../../components/doctor/DoctorDashboard';
import DashboardLayout from '../../layouts/DashboardLayout';

const DoctorDashboardPage = () => {
  return (
    <DashboardLayout>
      <DoctorDashboard />
    </DashboardLayout>
  );
};

export default DoctorDashboardPage;