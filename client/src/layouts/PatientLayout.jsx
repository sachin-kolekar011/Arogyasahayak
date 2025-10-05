import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/common/Header';
import PatientSidebar from '../components/patient/PatientSidebar';

const PatientLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <PatientSidebar />
        <main className="flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default PatientLayout;