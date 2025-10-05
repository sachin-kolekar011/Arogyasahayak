// // src/pages/doctor/DoctorAddRecordPage.js
// import React, { useState } from 'react';
// import DashboardLayout from '../../layouts/DashboardLayout';
// import AddRecordForm from '../../components/doctor/AddRecordForm';
// import { FaCheckCircle } from 'react-icons/fa';

// const DoctorAddRecordPage = () => {
//   const [submitStatus, setSubmitStatus] = useState({ loading: false, error: null, success: false });
//   const [successMessage, setSuccessMessage] = useState('');

//   const handleSubmit = async (formData) => {

//     setSubmitStatus({ loading: true, error: null, success: false });
//     setSuccessMessage('');
    
//     try {
//       // Simulate API call to submit medical record
//       console.log('Submitting medical record:', formData);
//       await new Promise(resolve => setTimeout(resolve, 1500));
      
//       setSubmitStatus({ loading: false, error: null, success: true });
      
//       // Set success message with different text for edit vs new record
//       const message = formData.id 
//         ? 'Medical record updated successfully!'
//         : 'Medical record added successfully! Patient has been notified.';
      
//       setSuccessMessage(message);
      
//       // Optionally redirect or clear form
//     } catch (err) {
//       setSubmitStatus({ 
//         loading: false, 
//         error: 'Failed to save medical record. Please try again later.', 
//         success: false 
//       });
//       console.error('Error saving record:', err);
//     }
//   };

//   return (
//     <DashboardLayout>
//       <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen py-8">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="mb-8">
//             <h1 className="text-3xl font-bold text-gray-900 mb-2">Medical Records</h1>
//             <div className="text-gray-600">
//               {submitStatus.success ? (
//                 <div className="flex items-center text-green-600">
//                   <FaCheckCircle className="mr-2" />
//                   <span>Record saved successfully</span>
//                 </div>
//               ) : (
//                 <p>Manage patient medical records and history</p>
//               )}
//             </div>
//           </div>

//           <div className="bg-white rounded-xl shadow-md overflow-hidden">
//             <AddRecordForm
//               onSubmit={handleSubmit}
//               isLoading={submitStatus.loading}
//               error={submitStatus.error}
//               successMessage={successMessage}
//             />
//           </div>
          
//           {submitStatus.success && (
//             <div className="mt-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg">
//               <div className="flex">
//                 <div className="flex-shrink-0">
//                   <svg className="h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
//                     <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
//                   </svg>
//                 </div>
//                 <div className="ml-3">
//                   <p className="text-sm text-blue-700">
//                     <span className="font-medium">Next steps:</span> The patient has been notified about this update. 
//                     You can view all records in the patient's profile.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// };

// export default DoctorAddRecordPage;









// src/pages/doctor/DoctorAddRecordPage.js
// import React, { useState } from 'react';
// import DashboardLayout from '../../layouts/DashboardLayout';
// import AddRecordForm from '../../components/doctor/AddRecordForm';
// import { FaCheckCircle, FaInfoCircle } from 'react-icons/fa';

// import { useAuth } from '../../contexts/AuthContext';
// import { useNavigate } from 'react-router-dom';

// const DoctorAddRecordPage = () => {
//   const { user } = useAuth();
//   const navigate = useNavigate();
//   const [submitStatus, setSubmitStatus] = useState({ 
//     loading: false, 
//     error: null, 
//     success: false 
//   });
//   const [successMessage, setSuccessMessage] = useState('');

//   const handleSubmit = async (formData) => {
//     setSubmitStatus({ loading: true, error: null, success: false });
//     setSuccessMessage('');
    
//     try {
//       // Prepare data for API
//       const recordData = {
//         patientId: formData.patientId,
//         doctorId: user.id,
//         recordDate: formData.recordDate,
//         diagnosis: formData.diagnosis,
//         treatment: formData.treatment,
//         medications: formData.medications,
//         notes: formData.notes,
//         treatmentDuration: formData.treatmentDuration,
//         followUpDate: formData.followUpDate
//       };

//       // API call to submit medical record
//       const response = await fetch('http://localhost:5000/api/medical-records', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           // 'Authorization': `Bearer ${localStorage.getItem('token')}`
//         },
//         body: JSON.stringify(recordData)
//       });

//       const result = await response.json();

//       if (!response.ok) {
//         throw new Error(result.message || 'Failed to save medical record');
//       }

//       setSubmitStatus({ loading: false, error: null, success: true });
      
//       // Set success message
//       const message = 'Medical record added successfully! Patient has been notified.';
//       setSuccessMessage(message);
      
//       // Redirect to patient records after a short delay
//       setTimeout(() => {
//         navigate(`/doctor/patient-records/${formData.patientId}`);
//       }, 2000);
      
//     } catch (err) {
//       setSubmitStatus({ 
//         loading: false, 
//         error: err.message || 'Failed to save medical record. Please try again later.', 
//         success: false 
//       });
//       console.error('Error saving record:', err);
//     }
//   };

//   return (
//     <DashboardLayout>
//       <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen py-8">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="mb-8">
//             <h1 className="text-3xl font-bold text-gray-900 mb-2">Medical Records</h1>
//             <div className="text-gray-600">
//               {submitStatus.success ? (
//                 <div className="flex items-center text-green-600">
//                   <FaCheckCircle className="mr-2" />
//                   <span>Record saved successfully</span>
//                 </div>
//               ) : (
//                 <p>Manage patient medical records and history</p>
//               )}
//             </div>
//           </div>

//           <div className="bg-white rounded-xl shadow-md overflow-hidden">
//             <AddRecordForm
//               onSubmit={handleSubmit}
//               isLoading={submitStatus.loading}
//               error={submitStatus.error}
//               successMessage={successMessage}
//             />
//           </div>
          
//           {submitStatus.success && (
//             <div className="mt-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg">
//               <div className="flex">
//                 <div className="flex-shrink-0">
//                   <FaInfoCircle className="h-5 w-5 text-blue-500" />
//                 </div>
//                 <div className="ml-3">
//                   <p className="text-sm text-blue-700">
//                     <span className="font-medium">Next steps:</span> The patient has been notified about this update. 
//                     You can view all records in the patient's profile. Redirecting in 2 seconds...
//                   </p>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// };

// export default DoctorAddRecordPage;








// // src/pages/doctor/DoctorAddRecordPage.js
// import React, { useState } from 'react';
// import DashboardLayout from '../../layouts/DashboardLayout';
// import AddRecordForm from '../../components/doctor/AddRecordForm';
// import { FaCheckCircle, FaInfoCircle } from 'react-icons/fa';
// import { useNavigate } from 'react-router-dom';

// const DoctorAddRecordPage = () => {
//   const navigate = useNavigate();
//   const [submitStatus, setSubmitStatus] = useState({ 
//     loading: false, 
//     error: null, 
//     success: false 
//   });
//   const [successMessage, setSuccessMessage] = useState('');

//   const handleSubmit = async (formData) => {
//     setSubmitStatus({ loading: true, error: null, success: false });
//     setSuccessMessage('');
    
//     try {
//       // Prepare data for API
//       const recordData = {
//         patientId: formData.patientId,
//         doctorId: 2, // Temporary value
//         recordDate: formData.recordDate,
//         diagnosis: formData.diagnosis,
//         treatment: formData.treatment,
//         medications: formData.medications,
//         notes: formData.notes,
//         treatmentDuration: formData.treatmentDuration,
//         followUpDate: formData.followUpDate
//       };

//       // API call without Authorization header
//       const response = await fetch('http://localhost:5000/api/medical-records/', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json'
//         },
//         body: JSON.stringify(recordData)
//       });

//       const result = await response.json();

//       if (!response.ok) {
//         throw new Error(result.message || 'Failed to save medical record');
//       }

//       setSubmitStatus({ loading: false, error: null, success: true });
//       setSuccessMessage('Medical record added successfully!');
      
//       // Optionally clear form or redirect
//       setTimeout(() => {
//         setSubmitStatus({ loading: false, error: null, success: false });
//       }, 3000);
      
//     } catch (err) {
//       setSubmitStatus({ 
//         loading: false, 
//         error: err.message || 'Failed to save medical record. Please try again later.', 
//         success: false 
//       });
//       console.error('Error saving record:', err);
//     }
//   };

//   return (
//     <DashboardLayout>
//       <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen py-8">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="mb-8">
//             <h1 className="text-3xl font-bold text-gray-900 mb-2">Medical Records</h1>
//             <div className="text-gray-600">
//               {submitStatus.success ? (
//                 <div className="flex items-center text-green-600">
//                   <FaCheckCircle className="mr-2" />
//                   <span>Record saved successfully</span>
//                 </div>
//               ) : (
//                 <p>Manage patient medical records and history</p>
//               )}
//             </div>
//           </div>

//           <div className="bg-white rounded-xl shadow-md overflow-hidden">
//             <AddRecordForm
//               onSubmit={handleSubmit}
//               isLoading={submitStatus.loading}
//               error={submitStatus.error}
//               successMessage={successMessage}
//             />
//           </div>
          
//           {submitStatus.success && (
//             <div className="mt-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg">
//               <div className="flex">
//                 <div className="flex-shrink-0">
//                   <FaInfoCircle className="h-5 w-5 text-blue-500" />
//                 </div>
//                 <div className="ml-3">
//                   <p className="text-sm text-blue-700">
//                     <span className="font-medium">Success:</span> Medical record was saved successfully.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// };

// export default DoctorAddRecordPage;













import React, { useState } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import AddRecordForm from '../../components/doctor/AddRecordForm';
import { FaCheckCircle, FaInfoCircle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const DoctorAddRecordPage = () => {
  const navigate = useNavigate();
  const [submitStatus, setSubmitStatus] = useState({ 
    loading: false, 
    error: null, 
    success: false 
  });
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = async (formData) => {
    setSubmitStatus({ loading: true, error: null, success: false });
    setSuccessMessage('');
    
    try {
      console.log("🔄 Submitting medical record:", formData);

      // Prepare data for API - USE SNAKE_CASE to match backend
      const recordData = {
        patient_id: formData.patient_id, // Changed from patientId to patient_id
        record_date: formData.record_date, // Changed from recordDate to record_date
        diagnosis: formData.diagnosis,
        treatment: formData.treatment,
        medications: formData.medications,
        notes: formData.notes,
        treatment_duration: formData.treatment_duration, // Changed from treatmentDuration to treatment_duration
        follow_up_date: formData.follow_up_date // Changed from followUpDate to follow_up_date
      };

      console.log("📤 Sending to backend:", recordData);

      // API call
      const response = await fetch('http://localhost:5000/api/medical-records/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(recordData)
      });

      const result = await response.json();
      console.log("📥 Backend response:", result);

      if (!response.ok) {
        throw new Error(result.message || `Failed to save medical record: ${response.status}`);
      }

      setSubmitStatus({ loading: false, error: null, success: true });
      setSuccessMessage('Medical record added successfully!');
      
      // Optionally clear form or redirect after success
      setTimeout(() => {
        setSubmitStatus({ loading: false, error: null, success: false });
        // You can redirect or reset form here
        // navigate('/doctor/medical-records');
      }, 3000);
      
    } catch (err) {
      console.error('❌ Error saving record:', err);
      setSubmitStatus({ 
        loading: false, 
        error: err.message || 'Failed to save medical record. Please try again later.', 
        success: false 
      });
    }
  };

  const handleCancel = () => {
    navigate('/doctor/medical-records');
  };

  return (
    <DashboardLayout>
      <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Add Medical Record</h1>
            <div className="text-gray-600">
              {submitStatus.success ? (
                <div className="flex items-center text-green-600">
                  <FaCheckCircle className="mr-2" />
                  <span>Record saved successfully</span>
                </div>
              ) : (
                <p>Create a new medical record for your patient</p>
              )}
            </div>
          </div>

          {submitStatus.error && (
            <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <span>{submitStatus.error}</span>
              </div>
            </div>
          )}

          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <AddRecordForm
              onSubmit={handleSubmit}
              isLoading={submitStatus.loading}
              error={submitStatus.error}
              successMessage={successMessage}
              onCancel={handleCancel}
            />
          </div>
          
          {submitStatus.success && (
            <div className="mt-6 bg-green-50 border-l-4 border-green-500 p-4 rounded-lg">
              <div className="flex">
                <div className="flex-shrink-0">
                  <FaInfoCircle className="h-5 w-5 text-green-500" />
                </div>
                <div className="ml-3">
                  <p className="text-sm text-green-700">
                    <span className="font-medium">Success:</span> Medical record was saved successfully. You can now view it in the medical records list.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DoctorAddRecordPage;