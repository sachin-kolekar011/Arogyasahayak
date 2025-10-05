import React from 'react';
import PatientList from './PatientList'; // Will be created below
import AddRecordForm from './AddRecordForm'; // Will be created below
import QRScanner from './QRScanner'; // Will be created below
import BookAppointmentPage from '../../pages/patient/BookAppointmentPage';
import DoctorAppointmentsPage from '../../pages/doctor/DoctorAppointmentsPage';
import { Link } from 'react-router-dom';
import MedicalHistoryPage from '../../pages/patient/MedicalHistoryPage';
const DoctorDashboard = () => {

 
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      
      <h1 className="text-4xl font-bold text-dark mb-8">Doctor Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {/* Quick Actions */}
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
          <h2 className="text-2xl font-semibold text-primary mb-4">Quick Actions</h2>
          <ul className="space-y-3">
            <li>
              <Link to="/doctor/patients" className="text-blue-600 hover:text-blue-800 font-medium">
                <i className="fas fa-users mr-2"></i>View All Patients
              </Link>
            </li>
            <li>
              <Link to="/doctor/records/add" className="text-blue-600 hover:text-blue-800 font-medium">
                <i className="fas fa-plus-circle mr-2"></i>Add New Medical Record
              </Link>
            </li>
            <li>
              <Link to="/doctor/scan-qr" className="text-blue-600 hover:text-blue-800 font-medium">
                <i className="fas fa-qrcode mr-2"></i>Scan Patient QR
              </Link>
            </li>
          </ul>
        </div>

        {/* Overview Cards */}
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
          <h2 className="text-2xl font-semibold text-primary mb-4">Patient Overview</h2>
          <p className="text-gray-700 mb-2">Total Patients: <span className="font-bold text-dark">150</span></p>
          <p className="text-gray-700 mb-2">New Patients (Last 7 days): <span className="font-bold text-green-600">5</span></p>
          <p className="text-gray-700">Patients with active treatments: <span className="font-bold text-accent">80</span></p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
          <h2 className="text-2xl font-semibold text-primary mb-4">Upcoming Appointments</h2>
          <ul className="space-y-2 text-gray-700">
            <li><span className="font-semibold">John Doe:</span> Today, 10:00 AM</li>
            <li><span className="font-semibold">Jane Smith:</span> Tomorrow, 02:00 PM</li>
            <li><span className="font-semibold">Alice Brown:</span> Friday, 11:30 AM</li>
          </ul>
        </div>
      </div>

      {/* Sections for common doctor tasks - can be components imported */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-dark mb-4">Recent Patient Activity</h2>
          {/* This could be a summary list of recent patient interactions */}
          <PatientList isDashboardView={true} /> {/* Limiting view for dashboard */}
        </div>



      {/* <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-dark mb-4">AI Assistant Integration</h2>
          <p className="text-gray-700 mb-4">
            Use the integrated AI for quick insights, document analysis, and health queries.
          </p>
          <Link to="/ai-assistant" className="btn-primary">
            <DoctorAppointmentsPage/>
          </Link>
        </div> */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-dark mb-4">AI Assistant Integration</h2>
          <p className="text-gray-700 mb-4">
            Use the integrated AI for quick insights, document analysis, and health queries.
          </p>
          <Link to="/ai-assistant" className="btn-primary">
            Launch AI Assistant
          </Link>
        </div>
      </div>
      <DoctorAppointmentsPage/>
      {/* <MedicalHistoryPage/> */}
    </div>
  );
};

export default DoctorDashboard;