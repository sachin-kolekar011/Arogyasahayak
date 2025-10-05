import React from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import QRGenerator from '../../components/QRGenerator'; // Assuming this is for patient's own QR
import MedicineReminder from '../../components/patient/MedicineReminder'; // Re-using
import BookAppointment from '../../components/patient/BookAppointment';
import { Link } from 'react-router-dom';
const PatientDashboardPage = () => {
  // In a real app, you'd get the patient's actual ID from useAuth or a Redux store
  const currentPatientId = 'PAT001'; // Placeholder

  return (
    <>
   
    <DashboardLayout>

      
      
     
      
      <div className="p-6 bg-gray-50 min-h-screen">
        <h1 className="text-4xl font-bold text-dark mb-8">Patient Dashboard</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Your Patient QR Code */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <QRGenerator patientId={currentPatientId} />
          </div>

          {/* Medicine Reminders (Overview) */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-primary mb-4">Upcoming Reminders</h2>
            <MedicineReminder /> {/* This component can be made to show a condensed view for dashboard */}
            {/* For a dashboard, you might show only "today's" or "upcoming" reminders */}
            <p className="text-sm text-gray-600 mt-4 text-center">
              Go to <Link to="/patient/reminders" className="text-primary hover:underline">Medicine Reminders</Link> for full management.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Quick Access to Medical History */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-primary mb-4">Quick Access</h2>
            <p className="text-gray-700 mb-4">
              View your comprehensive medical history anytime.
            </p>
            <Link to="/patient/history" className="btn-primary-outline">
              <i className="fas fa-file-medical mr-2"></i>View Medical History
            </Link>
          </div>

          {/* Family Connect */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-primary mb-4">Family Connections</h2>
            <p className="text-gray-700 mb-4">
              Manage who can view your health information.
            </p>
            <Link to="/patient/family-connect" className="btn-primary-outline">
              <i className="fas fa-users mr-2"></i>Manage Family Access
            </Link>
          </div>

          <div>
            <br></br>
            <br></br>
          </div>
        </div>
         <BookAppointment/>
      </div>
    </DashboardLayout>
    </>
  );
};

export default PatientDashboardPage;