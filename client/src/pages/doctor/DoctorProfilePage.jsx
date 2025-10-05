// src/pages/doctor/DoctorProfilePage.js
import React from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import DoctorProfile from '../../components/doctor/DoctorProfile';

const DoctorProfilePage = () => {
  return (
    <DashboardLayout>
      <div className="bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
            <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
              Doctor Account
            </div>
          </div>
          
          <div className="bg-white shadow rounded-lg mb-6 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-800">Profile Management</h2>
                <div className="text-sm text-gray-500">
                  Keep your profile updated to help patients find you
                </div>
              </div>
            </div>
          </div>
          
          <DoctorProfile />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DoctorProfilePage;