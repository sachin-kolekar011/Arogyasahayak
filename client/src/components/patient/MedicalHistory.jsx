// import React, { useState, useEffect } from 'react';
// import Loader from '../common/Loader';
// import ErrorBoundary from '../common/ErrorBoundary';
// import { format } from 'date-fns';
// import QRGenerator from '../QRGenerator';
// // import DarkModeToggle from '../common/DarkModeToggle';
// import NotificationBell from '../NotificationBell';

// // Simulated patientId for demo; in real app, get from context/auth
// const patientId = 'PAT-' + Math.random().toString(36).substr(2, 8).toUpperCase();

// const MedicalHistory = () => {
//   const [medicalRecords, setMedicalRecords] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [copied, setCopied] = useState(false);

//   useEffect(() => {
//     // In a real app, this would fetch medical records for the specific patientId
//     const fetchMedicalHistory = async () => {
//       try {
//         setLoading(true);
//         // Simulate API call for a patient's medical history
//         const response = await new Promise(resolve => setTimeout(() => {
//           resolve({
//             data: [
//               {
//                 id: 'REC001',
//                 patientId: patientId,
//                 recordDate: '2024-07-20',
//                 diagnosis: 'Acute Bronchitis',
//                 treatment: 'Rest, fluids, Amoxicillin (250mg, BID for 7 days).',
//                 medications: [{ name: 'Amoxicillin', dosage: '250mg', frequency: 'BID' }],
//                 notes: 'Patient responded well to initial treatment.',
//                 treatmentDuration: '7 days',
//                 followUpDate: '2024-07-27',
//                 doctorName: 'Dr. Emily White',
//               },
//               {
//                 id: 'REC002',
//                 patientId: patientId,
//                 recordDate: '2024-06-15',
//                 diagnosis: 'Seasonal Allergies',
//                 treatment: 'Antihistamines (Loratadine 10mg, QD). Avoid allergens.',
//                 medications: [{ name: 'Loratadine', dosage: '10mg', frequency: 'QD' }],
//                 notes: 'Patient experienced mild symptoms. Advised regular use during allergy season.',
//                 treatmentDuration: 'As needed',
//                 followUpDate: null,
//                 doctorName: 'Dr. Emily White',
//               },
//             ]
//           });
//         }, 1200));
//         setMedicalRecords(response.data);
//       } catch (err) {
//         setError("Failed to fetch medical history.");
//         console.error("Error fetching medical history:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchMedicalHistory();
//   }, []); // Only run once for demo

//   const handleCopy = () => {
//     navigator.clipboard.writeText(patientId);
//     setCopied(true);
//     setTimeout(() => setCopied(false), 1500);
//   };

//   return (
//     <ErrorBoundary>
//       <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md">
//         <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
//           <div className="flex items-center gap-4">
//             <QRGenerator value={patientId} label="My QR Code" />
//             <div>
//               <span className="block text-xs text-gray-500 select-all">ID: {patientId}</span>
//               <button className="btn btn-xs mt-1 text-xs px-2 py-1 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded transition" onClick={handleCopy}>
//                 {copied ? 'Copied!' : 'Copy ID'}
//               </button>
//             </div>
//           </div>
//           <div className="flex items-center gap-4">
//             <NotificationBell />
//             <DarkModeToggle />
//           </div>
//         </div>
//         <h2 className="text-2xl font-semibold text-dark dark:text-white mb-4">Medical History</h2>
//         {loading ? (
//           <Loader message="Loading medical history..." />
//         ) : error ? (
//           <div className="text-red-500 p-4">{error}</div>
//         ) : medicalRecords.length === 0 ? (
//           <p className="text-gray-500">No medical records found for this patient.</p>
//         ) : (
//           <div className="space-y-6">
//             {medicalRecords.map((record) => (
//               <div key={record.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-800 shadow-sm">
//                 <div className="flex justify-between items-center mb-2">
//                   <h3 className="text-xl font-bold text-primary dark:text-blue-300">{record.diagnosis}</h3>
//                   <span className="text-sm text-gray-600 dark:text-gray-300">
//                     Date: {format(new Date(record.recordDate), 'MMM dd, yyyy')}
//                   </span>
//                 </div>
//                 <p className="text-gray-700 dark:text-gray-200 mb-2">
//                   <span className="font-semibold">Treatment:</span> {record.treatment}
//                 </p>
//                 {record.medications && record.medications.length > 0 && (
//                   <div className="mb-2">
//                     <p className="font-semibold text-gray-700 dark:text-gray-200">Medications:</p>
//                     <ul className="list-disc list-inside ml-4 text-gray-600 dark:text-gray-300">
//                       {record.medications.map((med, idx) => (
//                         <li key={idx}>{med.name} - {med.dosage} ({med.frequency})</li>
//                       ))}
//                     </ul>
//                   </div>
//                 )}
//                 {record.treatmentDuration && (
//                   <p className="text-gray-700 dark:text-gray-200 mb-2">
//                     <span className="font-semibold">Duration:</span> {record.treatmentDuration}
//                   </p>
//                 )}
//                 {record.followUpDate && (
//                   <p className="text-gray-700 dark:text-gray-200 mb-2">
//                     <span className="font-semibold">Follow-up:</span> {format(new Date(record.followUpDate), 'MMM dd, yyyy')}
//                   </p>
//                 )}
//                 {record.notes && (
//                   <p className="text-gray-700 dark:text-gray-200 mb-2">
//                     <span className="font-semibold">Notes:</span> {record.notes}
//                   </p>
//                 )}
//                 <p className="text-right text-sm text-gray-500 dark:text-gray-400 mt-3">
//                   Recorded by: {record.doctorName || 'N/A'}
//                 </p>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </ErrorBoundary>
//   );
// };

// export default MedicalHistory;


import React, { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash, FaUserMd, FaCalendar, FaPills } from 'react-icons/fa';
import { useMedical } from '../../contexts/MedicalContext'; 
// import AddRecordForm from '../components/AddRecordForm';
import AddRecordForm from '../doctor/AddRecordForm';

const MedicalHistory = () => {
  const { 
    medicalHistory, 
    doctorPatients, 
    loading, 
    error, 
    fetchDoctorPatients, 
    fetchMedicalHistory, 
    addRecord, 
    updateRecord, 
    deleteRecord 
  } = useMedical();

  const [selectedPatient, setSelectedPatient] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    fetchDoctorPatients();
  }, [fetchDoctorPatients]);

  const handlePatientSelect = (patientId) => {
    setSelectedPatient(patientId);
    if (patientId) {
      fetchMedicalHistory(patientId);
    }
  };

  const handleAddRecord = async (formData) => {
    try {
      await addRecord(formData);
      setSuccessMessage('Medical record added successfully!');
      setShowAddForm(false);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      console.error('Error adding record:', err);
    }
  };

  const handleUpdateRecord = async (formData) => {
    try {
      await updateRecord(editingRecord.record_id, formData);
      setSuccessMessage('Medical record updated successfully!');
      setEditingRecord(null);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      console.error('Error updating record:', err);
    }
  };

  const handleDeleteRecord = async (recordId) => {
    if (window.confirm('Are you sure you want to delete this medical record?')) {
      try {
        await deleteRecord(recordId);
        setSuccessMessage('Medical record deleted successfully!');
        setTimeout(() => setSuccessMessage(''), 3000);
      } catch (err) {
        console.error('Error deleting record:', err);
      }
    }
  };

  const getPatientName = (patientId) => {
    const patient = doctorPatients.find(p => p.patient_id === patientId);
    return patient ? patient.full_name : 'Unknown Patient';
  };

  if (showAddForm) {
    return (
      <AddRecordForm
        onSubmit={handleAddRecord}
        isLoading={loading}
        error={error}
        successMessage={successMessage}
        onCancel={() => setShowAddForm(false)}
      />
    );
  }

  if (editingRecord) {
    return (
      <AddRecordForm
        onSubmit={handleUpdateRecord}
        isLoading={loading}
        error={error}
        initialData={editingRecord}
        successMessage={successMessage}
        onCancel={() => setEditingRecord(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Medical History</h1>
              <p className="text-gray-600 mt-2">Manage patient medical History and treatment history</p>
            </div>
            <button
              onClick={() => setShowAddForm(true)}
              disabled={doctorPatients.length === 0}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium flex items-center transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FaPlus className="mr-2" />
              Add New Record
            </button>
          </div>

          {/* Patient Selection */}
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Patient
            </label>
            <select
              value={selectedPatient}
              onChange={(e) => handlePatientSelect(e.target.value)}
              className="w-full md:w-1/3 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Choose a patient...</option>
              {doctorPatients.map(patient => (
                <option key={patient.patient_id} value={patient.patient_id}>
                  {patient.full_name} ({patient.village}) - {patient.mobile_number}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
            {successMessage}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Medical History List */}
        {selectedPatient ? (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800">
                Medical History - {getPatientName(selectedPatient)}
              </h2>
              <p className="text-gray-600 text-sm mt-1">
                {medicalHistory.length} record(s) found
              </p>
            </div>

            {loading ? (
              <div className="p-8 text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                <p className="text-gray-600 mt-4">Loading medical History...</p>
              </div>
            ) : medicalHistory.length === 0 ? (
              <div className="p-8 text-center">
                <FaFileMedicalAlt className="mx-auto text-gray-400 text-4xl mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No medical History found</h3>
                <p className="text-gray-600 mb-4">Start by adding the first medical record for this patient.</p>
                <button
                  onClick={() => setShowAddForm(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium"
                >
                  Add First Record
                </button>
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {medicalHistory.map((record) => (
                  <div key={record.record_id} className="p-6 hover:bg-gray-50 transition">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">
                          {record.diagnosis}
                        </h3>
                        <div className="flex items-center text-sm text-gray-600 space-x-4">
                          <span className="flex items-center">
                            <FaCalendar className="mr-1" />
                            {record.record_date}
                          </span>
                          <span className="flex items-center">
                            <FaUserMd className="mr-1" />
                            Dr. {record.doctor_name}
                          </span>
                          {record.follow_up_date && (
                            <span className="flex items-center text-orange-600">
                              <FaCalendar className="mr-1" />
                              Follow-up: {record.follow_up_date}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => setEditingRecord(record)}
                          className="text-blue-600 hover:text-blue-800 p-2 rounded-full hover:bg-blue-50 transition"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDeleteRecord(record.record_id)}
                          className="text-red-600 hover:text-red-800 p-2 rounded-full hover:bg-red-50 transition"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <h4 className="font-medium text-gray-700 mb-2">Treatment</h4>
                        <p className="text-gray-600">{record.treatment}</p>
                      </div>
                      {record.treatment_duration && (
                        <div>
                          <h4 className="font-medium text-gray-700 mb-2">Duration</h4>
                          <p className="text-gray-600">{record.treatment_duration}</p>
                        </div>
                      )}
                    </div>

                    {record.medications && record.medications.length > 0 && (
                      <div className="mb-4">
                        <h4 className="font-medium text-gray-700 mb-2 flex items-center">
                          <FaPills className="mr-2" />
                          Medications
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                          {record.medications.map((med, index) => (
                            <div key={index} className="bg-blue-50 px-3 py-2 rounded-lg">
                              <div className="font-medium text-blue-800">{med.name}</div>
                              <div className="text-sm text-blue-600">
                                {med.dosage} · {med.frequency}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {record.notes && (
                      <div>
                        <h4 className="font-medium text-gray-700 mb-2">Notes</h4>
                        <p className="text-gray-600">{record.notes}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <FaUserMd className="mx-auto text-gray-400 text-5xl mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">Select a Patient</h3>
            <p className="text-gray-600 mb-6">
              Choose a patient from the dropdown above to view and manage their medical History.
            </p>
            {doctorPatients.length === 0 && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 inline-block">
                <p className="text-yellow-700">
                  No patients available. You need to have treated patients to view medical History.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicalHistory;