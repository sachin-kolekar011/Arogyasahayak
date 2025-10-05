// src/pages/patient/DoctorProfilePage.js
import React from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import DoctorProfile from '../../components/patient/DoctorProfile';
import AppointmentRequestPage from './AppointmentRequestPage';
const DoctorProfilePage = () => {
  return (
    <DashboardLayout>
      <div className="p-6 bg-gray-50 min-h-screen">
         
        <DoctorProfile />
      </div>
    </DashboardLayout>
  );
};

export default DoctorProfilePage;