// src/pages/patient/BookAppointmentPage.js
import React from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import BookAppointment from '../../components/patient/BookAppointment';
import AppointmentRequestPage from './AppointmentRequestPage';

const BookAppointmentPage = () => {
    
  return (
    <DashboardLayout>
      <div className="p-6 bg-gray-50 min-h-screen">
        <BookAppointment />
        
      </div>
      
    </DashboardLayout>
  );
};

export default BookAppointmentPage;