import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useMedical } from '../contexts/MedicalContext';
import Loader from '../common/Loader';
import { FaUser, FaPhone, FaMapMarker, FaTint, FaAllergies, FaHeart, FaCalendar, FaFileMedical } from 'react-icons/fa';

const PatientMedicalHistory = () => {
  const { patientId } = useParams();
  const { currentPatient, medicalHistory, loading, error, fetchPatientDetails } = useMedical();
  const [activeTab, setActiveTab] = useState('history');

  useEffect(() => {
    if (patientId) {
      fetchPatientDetails(patientId);
    }
  }, [patientId, fetchPatientDetails]);

  if (loading) {
    return <Loader message="Loading patient details..." />;
  }

  if (error) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="text-red-500 text-center p-4">
          {error}
          <div className="mt-4">
            <Link to="/doctor/patients" className="text-blue-600 hover:underline">
              ← Back to Patients
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!currentPatient) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md text-center">
        <div className="text-gray-500">Patient not found</div>
        <Link to="/doctor/patients" className="text-blue-600 hover:underline mt-4 inline-block">
          ← Back to Patients
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm mb-6 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white p-6">
          <div className="flex justify-between items-start">
            <div className="flex items-center space-x-4">
              <div className="bg-white/20 p-3 rounded-full">
                <FaUser className="text-2xl" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">{currentPatient.full_name}</h1>
                <p className="text-blue-100">Patient ID: #{currentPatient.patient_id}</p>
              </div>
            </div>
            <Link 
              to="/doctor/patients"
              className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition"
            >
              ← Back to Patients
            </Link>
          </div>
        </div>

        {/* Patient Info */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="flex items-center space-x-3">
              <FaUser className="text-blue-500 text-xl" />
              <div>
                <p className="text-sm text-gray-500">Age & Gender</p>
                <p className="font-semibold">{currentPatient.age} years • {currentPatient.gender}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <FaPhone className="text-green-500 text-xl" />
              <div>
                <p className="text-sm text-gray-500">Contact</p>
                <p className="font-semibold">{currentPatient.mobile_number}</p>
                {currentPatient.emergency_contact_number && (
                  <p className="text-xs text-gray-500">Emergency: {currentPatient.emergency_contact_number}</p>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <FaMapMarker className="text-orange-500 text-xl" />
              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="font-semibold">{currentPatient.village}, {currentPatient.district}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <FaTint className="text-red-500 text-xl" />
              <div>
                <p className="text-sm text-gray-500">Blood Group</p>
                <p className="font-semibold">{currentPatient.blood_group || 'Not specified'}</p>
              </div>
            </div>
          </div>

          {/* Medical Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {currentPatient.known_allergies && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <FaAllergies className="text-red-500" />
                  <h3 className="font-semibold text-red-800">Known Allergies</h3>
                </div>
                <p className="text-red-700">{currentPatient.known_allergies}</p>
              </div>
            )}

            {currentPatient.chronic_conditions && (
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <FaHeart className="text-orange-500" />
                  <h3 className="font-semibold text-orange-800">Chronic Conditions</h3>
                </div>
                <p className="text-orange-700">{currentPatient.chronic_conditions}</p>
              </div>
            )}

            {currentPatient.height_cm && currentPatient.weight_kg && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-800 mb-2">Physical Stats</h3>
                <p className="text-blue-700">
                  Height: {currentPatient.height_cm} cm • Weight: {currentPatient.weight_kg} kg
                </p>
              </div>
            )}

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <FaCalendar className="text-gray-500" />
                <h3 className="font-semibold text-gray-800">Registration</h3>
              </div>
              <p className="text-gray-700">
                Registered on {new Date(currentPatient.registration_date).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm mb-6">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            <button
              onClick={() => setActiveTab('history')}
              className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                activeTab === 'history'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <FaFileMedical className="inline mr-2" />
              Medical History ({medicalHistory.length})
            </button>
          </nav>
        </div>

        {/* Medical History */}
        {activeTab === 'history' && (
          <div className="p-6">
            {medicalHistory.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <FaFileMedical className="text-4xl text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Medical Records</h3>
                <p className="mb-4">No medical records found for this patient.</p>
                <Link
                  to={`/doctor/medical-records?patient=${currentPatient.patient_id}`}
                  className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 inline-block"
                >
                  Add First Record
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {medicalHistory.map((record) => (
                  <div key={record.record_id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">
                          {record.diagnosis}
                        </h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="flex items-center">
                            <FaCalendar className="mr-1" />
                            {new Date(record.record_date).toLocaleDateString()}
                          </span>
                          <span>By Dr. {record.doctor_name}</span>
                          {record.follow_up_date && (
                            <span className="text-orange-600 flex items-center">
                              <FaCalendar className="mr-1" />
                              Follow-up: {new Date(record.follow_up_date).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                      </div>
                      {record.treatment_duration && (
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                          {record.treatment_duration}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <h4 className="font-medium text-gray-700 mb-2">Treatment Plan</h4>
                        <p className="text-gray-600 whitespace-pre-line">{record.treatment}</p>
                      </div>
                      
                      {record.notes && (
                        <div>
                          <h4 className="font-medium text-gray-700 mb-2">Additional Notes</h4>
                          <p className="text-gray-600 whitespace-pre-line">{record.notes}</p>
                        </div>
                      )}
                    </div>

                    {record.medications && record.medications.length > 0 && (
                      <div>
                        <h4 className="font-medium text-gray-700 mb-2">Medications Prescribed</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {record.medications.map((med, index) => (
                            <div key={index} className="bg-green-50 border border-green-200 rounded-lg p-3">
                              <div className="font-medium text-green-800">{med.name}</div>
                              <div className="text-sm text-green-600">
                                {med.dosage} • {med.frequency}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientMedicalHistory;