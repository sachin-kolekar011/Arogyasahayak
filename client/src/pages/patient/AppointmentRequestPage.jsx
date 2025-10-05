// src/pages/patient/AppointmentRequestPage.js
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FaCalendarAlt, FaClock, FaStethoscope, FaNotesMedical, FaUserInjured } from 'react-icons/fa';
import DashboardLayout from '../../layouts/DashboardLayout';
import Loader from '../../components/common/Loader';

const AppointmentRequestPage = () => {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    reason: '',
    notes: '',
    patientId: 'PAT001' // In real app, get from auth context
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [doctor, setDoctor] = useState({
    id: doctorId,
    name: 'Dr. Rajeev Ardey',
    specialty: 'General Physician',
    consultationFee: 1000,
    city: 'Mumbai'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

// const handleSubmit = async (e) => {
//   e.preventDefault();
//   setLoading(true);
//   setError('');
  
//   try {
//     // Prepare the appointment data to send
//     const appointmentData = {
//       ...formData,
//       doctorId,
//       status: 'pending'
//     };

//     // API call to send appointment request
//     const response = await fetch('http://localhost:5000/api/appointments', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json'
//       },
//       body: JSON.stringify(appointmentData)
//     });
    
//     // Check if response is successful
//     if (!response.ok) {
//       // Try to get error message from response
//       const errorData = await response.json();
//       throw new Error(errorData.message || 'Failed to send appointment request');
//     }
    
//     const data = await response.json();
//     setSuccess(true);
    
//     // Redirect to appointments page after 2 seconds
//     setTimeout(() => {
//       navigate('/patient/appointments');
//     }, 2000);
//   } catch (err) {
//     setError(err.message || 'An unexpected error occurred');
//     console.error('Appointment request error:', err);
//   } finally {
//     setLoading(false);
//   }
// };

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError('');
  
  try {
    console.log('Submitting:', formData); // Debug log
    
    const response = await fetch('http://localhost:5000/api/appointments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        ...formData,
        doctorId:'DOC001',
        status: 'pending'
      })
    });
    
    console.log('Response status:', response.status); // Debug log
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('Success:', data); // Debug log
    setSuccess(true);
    
    setTimeout(() => {
      navigate('/patient/appointments');
    }, 2000);
  } catch (err) {
    console.error('Appointment request error:', err);
    setError(err.message || 'An unexpected error occurred');
  } finally {
    setLoading(false);
  }
};
  return (
    <DashboardLayout>
      <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Request Appointment</h1>
            <p className="text-gray-600">Send an appointment request to the doctor</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white p-6">
              <div className="flex items-center">
                <FaUserInjured className="text-2xl mr-3" />
                <div>
                  <h2 className="text-xl font-bold">With {doctor.name}</h2>
                  <p className="text-blue-100">{doctor.specialty} in {doctor.city}</p>
                </div>
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-2 flex items-center">
                    <FaCalendarAlt className="mr-2 text-blue-600" />
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    required
                    min={new Date().toISOString().split('T')[0]} // Only future dates
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-2 flex items-center">
                    <FaClock className="mr-2 text-blue-600" />
                    Preferred Time
                  </label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    required
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2 flex items-center">
                  <FaStethoscope className="mr-2 text-blue-600" />
                  Reason for Appointment
                </label>
                <textarea
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[100px]"
                  placeholder="Briefly describe the reason for your appointment"
                  required
                ></textarea>
              </div>
              
              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2 flex items-center">
                  <FaNotesMedical className="mr-2 text-blue-600" />
                  Additional Notes
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[80px]"
                  placeholder="Any additional information you'd like to share"
                ></textarea>
              </div>
              
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                  {error}
                </div>
              )}
              
              {success && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
                  Appointment request sent successfully! Redirecting to appointments...
                </div>
              )}
              
              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-800 py-3 px-6 rounded-lg font-medium transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className={`bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-medium transition ${
                    loading ? 'opacity-75 cursor-not-allowed' : ''
                  }`}
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending Request...
                    </span>
                  ) : (
                    'Send Appointment Request'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AppointmentRequestPage;