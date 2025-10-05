import React from 'react';
import PatientList from '../../components/doctor/PatientList';
import DashboardLayout from '../../layouts/DashboardLayout';

const DoctorPatientListPage = () => {
  return (
    <DashboardLayout>
      <div className="p-6 bg-gray-50 min-h-full">
        <PatientList />
      </div>
    </DashboardLayout>
  );
};

export default DoctorPatientListPage;