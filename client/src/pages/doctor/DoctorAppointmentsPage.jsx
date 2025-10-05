// src/pages/doctor/DoctorAppointmentsPage.js
import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { FaCalendarAlt, FaClock, FaUser, FaCheck, FaTimes, FaCalendarCheck } from 'react-icons/fa';

const DoctorAppointmentsPage = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [actionType, setActionType] = useState(''); // 'accept', 'reject', 'reschedule'
  const [responseMessage, setResponseMessage] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('');

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Mock appointments data
        const mockAppointments = [
          {
            id: 'APT001',
            patientId: 'PAT001',
            patientName: 'Rahul Sharma',
            date: '2023-10-15',
            time: '10:00',
            reason: 'Annual checkup',
            status: 'pending'
          },
          {
            id: 'APT002',
            patientId: 'PAT002',
            patientName: 'Priya Patel',
            date: '2023-10-16',
            time: '14:30',
            reason: 'Headache and dizziness',
            status: 'pending'
          },
          {
            id: 'APT003',
            patientId: 'PAT003',
            patientName: 'Amit Kumar',
            date: '2023-10-17',
            time: '11:15',
            reason: 'Follow-up for medication',
            status: 'pending'
          }
        ];
        
        setAppointments(mockAppointments);
      } catch (err) {
        setError('Failed to load appointment requests');
      } finally {
        setLoading(false);
      }
    };
    
    fetchAppointments();
  }, []);

  const handleAction = (appointment, action) => {
    setSelectedAppointment(appointment);
    setActionType(action);
    setResponseMessage('');
    setNewDate('');
    setNewTime('');
  };

  const handleSubmitAction = async () => {
    if (!selectedAppointment) return;
    
    try {
      // Simulate API call to update appointment status
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Update appointment in local state
      const updatedAppointments = appointments.map(app => 
        app.id === selectedAppointment.id ? {
          ...app,
          status: actionType,
          response: responseMessage,
          newDate: actionType === 'reschedule' ? newDate : app.date,
          newTime: actionType === 'reschedule' ? newTime : app.time
        } : app
      );
      
      setAppointments(updatedAppointments);
      setSelectedAppointment(null);
      setActionType('');
      
      // Show success message
      alert(`Appointment ${actionType} successfully!`);
    } catch (err) {
      alert(`Failed to ${actionType} appointment: ${err.message}`);
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'accepted':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'rescheduled':
        return 'bg-blue-100 text-blue-800';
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
      case 'rescheduled':
        return 'Rescheduled';
      case 'pending':
        return 'Pending';
      default:
        return 'Unknown';
    }
  };

  return (
    // <DashboardLayout>
      <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Appointment Requests</h1>
            <p className="text-gray-600">Manage patient appointment requests</p>
          </div>
          
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
                <p>Loading appointment requests...</p>
              </div>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          ) : appointments.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-8 text-center">
              <FaCalendarAlt className="mx-auto text-gray-400 text-4xl mb-4" />
              <h2 className="text-xl font-medium text-gray-900 mb-2">No appointment requests</h2>
              <p className="text-gray-500">You don't have any pending appointment requests.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {appointments.map(appointment => (
                <div key={appointment.id} className="bg-white rounded-xl shadow-md overflow-hidden">
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h2 className="text-xl font-bold text-gray-900 flex items-center">
                          <FaUser className="text-blue-500 mr-2" />
                          <span>{appointment.patientName}</span>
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
                    
                    {appointment.status === 'pending' && (
                      <div className="flex flex-wrap gap-3">
                        <button
                          onClick={() => handleAction(appointment, 'accept')}
                          className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg flex items-center"
                        >
                          <FaCheck className="mr-2" /> Accept
                        </button>
                        <button
                          onClick={() => handleAction(appointment, 'reject')}
                          className="bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg flex items-center"
                        >
                          <FaTimes className="mr-2" /> Reject
                        </button>
                        <button
                          onClick={() => handleAction(appointment, 'reschedule')}
                          className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg flex items-center"
                        >
                          <FaCalendarCheck className="mr-2" /> Reschedule
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {/* Action Modal */}
        {selectedAppointment && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
              <h3 className="text-lg font-bold mb-4">
                {actionType === 'accept' ? 'Accept Appointment' : 
                 actionType === 'reject' ? 'Reject Appointment' : 'Reschedule Appointment'}
              </h3>
              
              <div className="mb-4">
                <p className="text-gray-700">
                  <span className="font-medium">Patient:</span> {selectedAppointment.patientName}
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">Original Date:</span> {selectedAppointment.date} at {selectedAppointment.time}
                </p>
              </div>
              
              {actionType === 'reject' && (
                <div className="mb-4">
                  <label className="block text-gray-700 mb-2">Reason for rejection</label>
                  <textarea
                    value={responseMessage}
                    onChange={(e) => setResponseMessage(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Please provide a reason for rejection"
                    rows="3"
                  ></textarea>
                </div>
              )}
              
              {actionType === 'reschedule' && (
                <div className="space-y-4 mb-4">
                  <div>
                    <label className="block text-gray-700 mb-2">New Date</label>
                    <input
                      type="date"
                      value={newDate}
                      onChange={(e) => setNewDate(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">New Time</label>
                    <input
                      type="time"
                      value={newTime}
                      onChange={(e) => setNewTime(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Message to patient</label>
                    <textarea
                      value={responseMessage}
                      onChange={(e) => setResponseMessage(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      placeholder="Explain why you need to reschedule"
                      rows="2"
                    ></textarea>
                  </div>
                </div>
              )}
              
              {actionType === 'accept' && (
                <div className="mb-4">
                  <label className="block text-gray-700 mb-2">Confirmation message (optional)</label>
                  <textarea
                    value={responseMessage}
                    onChange={(e) => setResponseMessage(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Add any additional instructions for the patient"
                    rows="2"
                  ></textarea>
                </div>
              )}
              
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => {
                    setSelectedAppointment(null);
                    setActionType('');
                  }}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 px-4 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitAction}
                  className={`${
                    actionType === 'accept' ? 'bg-green-600 hover:bg-green-700' :
                    actionType === 'reject' ? 'bg-red-600 hover:bg-red-700' :
                    'bg-blue-600 hover:bg-blue-700'
                  } text-white py-2 px-4 rounded-lg`}
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    // </DashboardLayout>
  );
};

export default DoctorAppointmentsPage;