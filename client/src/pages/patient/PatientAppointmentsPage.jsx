// src/pages/patient/PatientAppointmentsPage.js
import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { FaCalendarAlt, FaClock, FaUserMd, FaCheckCircle, FaTimesCircle, FaExclamationCircle, FaSpinner } from 'react-icons/fa';

const PatientAppointmentsPage = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Mock appointments data
        const mockAppointments = [
          {
            id: 'APT001',
            doctorId: 'DOC001',
            doctorName: 'Dr. Rajeev Ardey',
            date: '2023-10-15',
            time: '10:00',
            reason: 'Annual checkup',
            status: 'accepted',
            response: 'Your appointment has been confirmed'
          },
          {
            id: 'APT002',
            doctorId: 'DOC002',
            doctorName: 'Dr. Vishwas Madhav Thakur',
            date: '2023-10-20',
            time: '14:30',
            reason: 'Persistent cough',
            status: 'pending',
            response: ''
          },
          {
            id: 'APT003',
            doctorId: 'DOC003',
            doctorName: 'Dr. Yogesh Jain',
            date: '2023-10-10',
            time: '11:15',
            reason: 'Blood test results review',
            status: 'rejected',
            response: 'Doctor is on leave that day'
          }
        ];
        
        setAppointments(mockAppointments);
      } catch (err) {
        setError('Failed to load appointments');
      } finally {
        setLoading(false);
      }
    };
    
    fetchAppointments();
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'accepted':
        return <FaCheckCircle className="text-green-500 text-xl" />;
      case 'rejected':
        return <FaTimesCircle className="text-red-500 text-xl" />;
      case 'pending':
        return <FaExclamationCircle className="text-yellow-500 text-xl" />;
      default:
        return <FaSpinner className="text-gray-500 text-xl" />;
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'accepted':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'accepted':
        return 'Accepted';
      case 'rejected':
        return 'Rejected';
      case 'pending':
        return 'Pending';
      default:
        return 'Unknown';
    }
  };

  return (
    <DashboardLayout>
      <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Appointments</h1>
            <p className="text-gray-600">View and manage your upcoming appointments</p>
          </div>
          
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
                <p>Loading appointments...</p>
              </div>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          ) : appointments.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-8 text-center">
              <FaCalendarAlt className="mx-auto text-gray-400 text-4xl mb-4" />
              <h2 className="text-xl font-medium text-gray-900 mb-2">No appointments scheduled</h2>
              <p className="text-gray-500 mb-4">You don't have any upcoming appointments.</p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-lg">
                Book an Appointment
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {appointments.map(appointment => (
                <div key={appointment.id} className="bg-white rounded-xl shadow-md overflow-hidden">
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h2 className="text-xl font-bold text-gray-900 flex items-center">
                          {getStatusIcon(appointment.status)}
                          <span className="ml-2">{appointment.doctorName}</span>
                        </h2>
                        <p className="text-gray-600 mt-1">{appointment.reason}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusClass(appointment.status)}`}>
                        {getStatusText(appointment.status)}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center">
                        <FaCalendarAlt className="text-gray-500 mr-2" />
                        <span className="text-gray-700">Date: {appointment.date}</span>
                      </div>
                      <div className="flex items-center">
                        <FaClock className="text-gray-500 mr-2" />
                        <span className="text-gray-700">Time: {appointment.time}</span>
                      </div>
                    </div>
                    
                    {appointment.response && (
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-gray-700">
                          <span className="font-medium">Doctor's response:</span> {appointment.response}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PatientAppointmentsPage;