// // // // src/components/doctor/AddRecordForm.js
// // // import React, { useState, useEffect } from 'react';
// // // import { FaPlus, FaTrash, FaCalendarAlt, FaNotesMedical, FaPills, FaFileMedicalAlt } from 'react-icons/fa';

// // // const AddRecordForm = ({ patientId, onSubmit, isLoading, error, initialData = {} }) => {
// // //   const [formData, setFormData] = useState({
// // //     patientId: patientId || initialData.patientId || '',
// // //     recordDate: initialData.recordDate || new Date().toISOString().split('T')[0],
// // //     diagnosis: initialData.diagnosis || '',
// // //     treatment: initialData.treatment || '',
// // //     medications: initialData.medications || [], // Array of { name, dosage, frequency }
// // //     notes: initialData.notes || '',
// // //     treatmentDuration: initialData.treatmentDuration || '', // e.g., "2 weeks", "3 months"
// // //     followUpDate: initialData.followUpDate || '',
// // //   });

// // //   const [newMedication, setNewMedication] = useState({ name: '', dosage: '', frequency: '' });
// // //   const [successMessage, setSuccessMessage] = useState('');

// // //   useEffect(() => {
// // //     if (initialData.id) {
// // //       setFormData({
// // //         patientId: initialData.patientId || '',
// // //         recordDate: initialData.recordDate || new Date().toISOString().split('T')[0],
// // //         diagnosis: initialData.diagnosis || '',
// // //         treatment: initialData.treatment || '',
// // //         medications: initialData.medications || [],
// // //         notes: initialData.notes || '',
// // //         treatmentDuration: initialData.treatmentDuration || '',
// // //         followUpDate: initialData.followUpDate || '',
// // //       });
// // //     }
// // //   }, [initialData]);

// // //   const handleChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setFormData((prev) => ({ ...prev, [name]: value }));
// // //   };

// // //   const handleMedicationChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setNewMedication((prev) => ({ ...prev, [name]: value }));
// // //   };

// // //   const addMedication = () => {
// // //     if (newMedication.name && newMedication.dosage && newMedication.frequency) {
// // //       setFormData((prev) => ({
// // //         ...prev,
// // //         medications: [...prev.medications, newMedication],
// // //       }));
// // //       setNewMedication({ name: '', dosage: '', frequency: '' });
// // //     } else {
// // //       alert('Please fill all medication fields.');
// // //     }
// // //   };

// // //   const removeMedication = (index) => {
// // //     setFormData((prev) => ({
// // //       ...prev,
// // //       medications: prev.medications.filter((_, i) => i !== index),
// // //     }));
// // //   };

// // //   const handleSubmit = (e) => {
// // //     e.preventDefault();
// // //     onSubmit(formData);
// // //   };

// // //   // Clear form after successful submission (for new records)
// // //   useEffect(() => {
// // //     if (successMessage && !initialData.id) {
// // //       const timer = setTimeout(() => {
// // //         setFormData({
// // //           patientId: patientId || '',
// // //           recordDate: new Date().toISOString().split('T')[0],
// // //           diagnosis: '',
// // //           treatment: '',
// // //           medications: [],
// // //           notes: '',
// // //           treatmentDuration: '',
// // //           followUpDate: '',
// // //         });
// // //         setSuccessMessage('');
// // //       }, 3000);
      
// // //       return () => clearTimeout(timer);
// // //     }
// // //   }, [successMessage, patientId, initialData.id]);

// // //   return (
// // //     <div className="bg-white rounded-xl shadow-xl max-w-4xl mx-auto my-8 overflow-hidden">
// // //       <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white p-6">
// // //         <div className="flex items-center">
// // //           <FaFileMedicalAlt className="text-3xl mr-3" />
// // //           <div>
// // //             <h2 className="text-2xl font-bold">{initialData.id ? 'Edit Medical Record' : 'Add New Medical Record'}</h2>
// // //             <p className="text-blue-100 mt-1">
// // //               {initialData.id 
// // //                 ? 'Update the patient medical details' 
// // //                 : 'Create a new medical record for the patient'}
// // //             </p>
// // //           </div>
// // //         </div>
// // //       </div>

// // //       <form onSubmit={handleSubmit} className="p-6">
// // //         {/* Patient ID */}
// // //         <div className="mb-6">
// // //           <label htmlFor="patientId" className="block text-gray-700 font-medium mb-2 flex items-center">
// // //             <FaNotesMedical className="mr-2 text-blue-600" />
// // //             Patient ID
// // //           </label>
// // //           <div className="relative">
// // //             <input
// // //               type="text"
// // //               id="patientId"
// // //               name="patientId"
// // //               value={formData.patientId}
// // //               onChange={handleChange}
// // //               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
// // //               placeholder="PAT001"
// // //               required
// // //               disabled={!!patientId || !!initialData.patientId}
// // //             />
// // //             <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
// // //               <FaNotesMedical />
// // //             </div>
// // //           </div>
// // //           <p className="text-sm text-gray-500 mt-1">Patient identifier from QR scan</p>
// // //         </div>

// // //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// // //           {/* Record Date */}
// // //           <div className="mb-6">
// // //             <label htmlFor="recordDate" className="block text-gray-700 font-medium mb-2 flex items-center">
// // //               <FaCalendarAlt className="mr-2 text-blue-600" />
// // //               Record Date
// // //             </label>
// // //             <div className="relative">
// // //               <input
// // //                 type="date"
// // //                 id="recordDate"
// // //                 name="recordDate"
// // //                 value={formData.recordDate}
// // //                 onChange={handleChange}
// // //                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
// // //                 required
// // //               />
// // //               <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
// // //                 <FaCalendarAlt />
// // //               </div>
// // //             </div>
// // //           </div>

// // //           {/* Follow-up Date */}
// // //           <div className="mb-6">
// // //             <label htmlFor="followUpDate" className="block text-gray-700 font-medium mb-2 flex items-center">
// // //               <FaCalendarAlt className="mr-2 text-blue-600" />
// // //               Follow-up Date
// // //             </label>
// // //             <div className="relative">
// // //               <input
// // //                 type="date"
// // //                 id="followUpDate"
// // //                 name="followUpDate"
// // //                 value={formData.followUpDate}
// // //                 onChange={handleChange}
// // //                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
// // //               />
// // //               <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
// // //                 <FaCalendarAlt />
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </div>

// // //         {/* Diagnosis */}
// // //         <div className="mb-6">
// // //           <label htmlFor="diagnosis" className="block text-gray-700 font-medium mb-2">
// // //             Diagnosis
// // //           </label>
// // //           <textarea
// // //             id="diagnosis"
// // //             name="diagnosis"
// // //             value={formData.diagnosis}
// // //             onChange={handleChange}
// // //             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[120px]"
// // //             placeholder="e.g., Acute Bronchitis"
// // //             required
// // //           ></textarea>
// // //         </div>

// // //         {/* Treatment */}
// // //         <div className="mb-6">
// // //           <label htmlFor="treatment" className="block text-gray-700 font-medium mb-2">
// // //             Treatment Plan
// // //           </label>
// // //           <textarea
// // //             id="treatment"
// // //             name="treatment"
// // //             value={formData.treatment}
// // //             onChange={handleChange}
// // //             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[120px]"
// // //             placeholder="e.g., Rest, fluids, antibiotics course."
// // //             required
// // //           ></textarea>
// // //         </div>

// // //         {/* Medications */}
// // //         <div className="mb-6">
// // //           <div className="flex items-center justify-between mb-4">
// // //             <label className="block text-gray-700 font-medium flex items-center">
// // //               <FaPills className="mr-2 text-blue-600" />
// // //               Medications
// // //             </label>
// // //             <span className="text-sm text-gray-500">{formData.medications.length} added</span>
// // //           </div>

// // //           <div className="space-y-3 mb-4">
// // //             {formData.medications.map((med, index) => (
// // //               <div key={index} className="flex items-center justify-between bg-blue-50 p-3 rounded-lg border border-blue-100">
// // //                 <div>
// // //                   <p className="font-medium text-gray-800">{med.name}</p>
// // //                   <p className="text-sm text-gray-600">
// // //                     {med.dosage} · {med.frequency}
// // //                   </p>
// // //                 </div>
// // //                 <button
// // //                   type="button"
// // //                   onClick={() => removeMedication(index)}
// // //                   className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition"
// // //                 >
// // //                   <FaTrash className="text-sm" />
// // //                 </button>
// // //               </div>
// // //             ))}

// // //             {formData.medications.length === 0 && (
// // //               <div className="text-center py-6 border-2 border-dashed border-gray-300 rounded-lg">
// // //                 <FaPills className="mx-auto text-gray-400 text-2xl mb-2" />
// // //                 <p className="text-gray-500">No medications added yet</p>
// // //               </div>
// // //             )}
// // //           </div>

// // //           <div className="bg-gray-50 p-4 rounded-lg">
// // //             <h3 className="font-medium text-gray-700 mb-3">Add New Medication</h3>
// // //             <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
// // //               <div>
// // //                 <label className="block text-sm text-gray-600 mb-1">Medication Name</label>
// // //                 <input
// // //                   type="text"
// // //                   name="name"
// // //                   value={newMedication.name}
// // //                   onChange={handleMedicationChange}
// // //                   className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
// // //                   placeholder="e.g., Amoxicillin"
// // //                 />
// // //               </div>
// // //               <div>
// // //                 <label className="block text-sm text-gray-600 mb-1">Dosage</label>
// // //                 <input
// // //                   type="text"
// // //                   name="dosage"
// // //                   value={newMedication.dosage}
// // //                   onChange={handleMedicationChange}
// // //                   className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
// // //                   placeholder="e.g., 500mg"
// // //                 />
// // //               </div>
// // //               <div>
// // //                 <label className="block text-sm text-gray-600 mb-1">Frequency</label>
// // //                 <input
// // //                   type="text"
// // //                   name="frequency"
// // //                   value={newMedication.frequency}
// // //                   onChange={handleMedicationChange}
// // //                   className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
// // //                   placeholder="e.g., BID, QD"
// // //                 />
// // //               </div>
// // //             </div>
// // //             <button
// // //               type="button"
// // //               onClick={addMedication}
// // //               className="flex items-center justify-center w-full bg-blue-100 hover:bg-blue-200 text-blue-700 font-medium py-2 px-4 rounded-lg transition"
// // //             >
// // //               <FaPlus className="mr-2" /> Add Medication
// // //             </button>
// // //           </div>
// // //         </div>

// // //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// // //           {/* Treatment Duration */}
// // //           <div className="mb-6">
// // //             <label htmlFor="treatmentDuration" className="block text-gray-700 font-medium mb-2">
// // //               Treatment Duration
// // //             </label>
// // //             <input
// // //               type="text"
// // //               id="treatmentDuration"
// // //               name="treatmentDuration"
// // //               value={formData.treatmentDuration}
// // //               onChange={handleChange}
// // //               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
// // //               placeholder="e.g., 2 weeks, 1 month"
// // //             />
// // //           </div>

// // //           {/* Notes */}
// // //           <div className="mb-6">
// // //             <label htmlFor="notes" className="block text-gray-700 font-medium mb-2">
// // //               Additional Notes
// // //             </label>
// // //             <textarea
// // //               id="notes"
// // //               name="notes"
// // //               value={formData.notes}
// // //               onChange={handleChange}
// // //               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[100px]"
// // //               placeholder="Any other relevant details or observations."
// // //             ></textarea>
// // //           </div>
// // //         </div>

// // //         {/* Status Messages */}
// // //         <div className="mt-8">
// // //           {error && (
// // //             <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-center">
// // //               <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
// // //                 <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
// // //               </svg>
// // //               {error}
// // //             </div>
// // //           )}

// // //           {successMessage && (
// // //             <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4 flex items-center">
// // //               <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
// // //                 <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
// // //               </svg>
// // //               {successMessage}
// // //             </div>
// // //           )}

// // //           <button
// // //             type="submit"
// // //             className={`w-full py-3 px-6 rounded-lg font-medium text-white transition ${
// // //               isLoading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
// // //             }`}
// // //             disabled={isLoading}
// // //           >
// // //             {isLoading ? (
// // //               <div className="flex items-center justify-center">
// // //                 <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
// // //                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
// // //                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
// // //                 </svg>
// // //                 {initialData.id ? 'Updating...' : 'Adding...'}
// // //               </div>
// // //             ) : initialData.id ? (
// // //               'Update Medical Record'
// // //             ) : (
// // //               'Add Medical Record'
// // //             )}
// // //           </button>
// // //         </div>
// // //       </form>
// // //     </div>
// // //   );
// // // };

// // // export default AddRecordForm;




// // // src/components/doctor/AddRecordForm.js
// // import React, { useState, useEffect } from 'react';
// // import { FaPlus, FaTrash, FaCalendarAlt, FaNotesMedical, FaPills, FaFileMedicalAlt, FaUserInjured } from 'react-icons/fa';

// // const AddRecordForm = ({ patientId, onSubmit, isLoading, error, initialData = {}, successMessage }) => {
// //   const [formData, setFormData] = useState({
// //     patientId: patientId || initialData.patientId || '',
// //     recordDate: initialData.recordDate || new Date().toISOString().split('T')[0],
// //     diagnosis: initialData.diagnosis || '',
// //     treatment: initialData.treatment || '',
// //     medications: initialData.medications || [],
// //     notes: initialData.notes || '',
// //     treatmentDuration: initialData.treatmentDuration || '',
// //     followUpDate: initialData.followUpDate || '',
// //   });

// //   const [newMedication, setNewMedication] = useState({ name: '', dosage: '', frequency: '' });

// //   useEffect(() => {
// //     if (initialData.id) {
// //       setFormData({
// //         patientId: initialData.patientId || '',
// //         recordDate: initialData.recordDate || new Date().toISOString().split('T')[0],
// //         diagnosis: initialData.diagnosis || '',
// //         treatment: initialData.treatment || '',
// //         medications: initialData.medications || [],
// //         notes: initialData.notes || '',
// //         treatmentDuration: initialData.treatmentDuration || '',
// //         followUpDate: initialData.followUpDate || '',
// //       });
// //     }
// //   }, [initialData]);

// //   const handleChange = (e) => {
// //     const { name, value } = e.target;
// //     setFormData((prev) => ({ ...prev, [name]: value }));
// //   };

// //   const handleMedicationChange = (e) => {
// //     const { name, value } = e.target;
// //     setNewMedication((prev) => ({ ...prev, [name]: value }));
// //   };

// //   const addMedication = () => {
// //     if (newMedication.name && newMedication.dosage && newMedication.frequency) {
// //       setFormData((prev) => ({
// //         ...prev,
// //         medications: [...prev.medications, newMedication],
// //       }));
// //       setNewMedication({ name: '', dosage: '', frequency: '' });
// //     }
// //   };

// //   const removeMedication = (index) => {
// //     setFormData((prev) => ({
// //       ...prev,
// //       medications: prev.medications.filter((_, i) => i !== index),
// //     }));
// //   };

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     onSubmit(formData);
// //   };

// //   return (
// //     <div className="bg-white rounded-xl shadow-xl max-w-4xl mx-auto my-8 overflow-hidden">
// //       <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white p-6">
// //         <div className="flex items-center">
// //           <FaFileMedicalAlt className="text-3xl mr-3" />
// //           <div>
// //             <h2 className="text-2xl font-bold">
// //               {initialData.id ? 'Edit Medical Record' : 'Add New Medical Record'}
// //             </h2>
// //             <p className="text-blue-100 mt-1">
// //               {initialData.id 
// //                 ? 'Update the patient medical details' 
// //                 : 'Create a new medical record for the patient'}
// //             </p>
// //           </div>
// //         </div>
// //       </div>

// //       <form onSubmit={handleSubmit} className="p-6">
// //         {/* Patient ID */}
// //         <div className="mb-6">
// //           <label htmlFor="patientId" className="block text-gray-700 font-medium mb-2 flex items-center">
// //             <FaUserInjured className="mr-2 text-blue-600" />
// //             Patient ID
// //           </label>
// //           <div className="relative">
// //             <input
// //               type="text"
// //               id="patientId"
// //               name="patientId"
// //               value={formData.patientId}
// //               onChange={handleChange}
// //               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
// //               placeholder="PAT001"
// //               required
// //               disabled={!!patientId || !!initialData.patientId}
// //             />
// //             <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
// //               <FaUserInjured />
// //             </div>
// //           </div>
// //           <p className="text-sm text-gray-500 mt-1">Patient identifier from QR scan</p>
// //         </div>

// //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// //           {/* Record Date */}
// //           <div className="mb-6">
// //             <label htmlFor="recordDate" className="block text-gray-700 font-medium mb-2 flex items-center">
// //               <FaCalendarAlt className="mr-2 text-blue-600" />
// //               Record Date
// //             </label>
// //             <div className="relative">
// //               <input
// //                 type="date"
// //                 id="recordDate"
// //                 name="recordDate"
// //                 value={formData.recordDate}
// //                 onChange={handleChange}
// //                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
// //                 required
// //               />
// //               <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
// //                 <FaCalendarAlt />
// //               </div>
// //             </div>
// //           </div>

// //           {/* Follow-up Date */}
// //           <div className="mb-6">
// //             <label htmlFor="followUpDate" className="block text-gray-700 font-medium mb-2 flex items-center">
// //               <FaCalendarAlt className="mr-2 text-blue-600" />
// //               Follow-up Date
// //             </label>
// //             <div className="relative">
// //               <input
// //                 type="date"
// //                 id="followUpDate"
// //                 name="followUpDate"
// //                 value={formData.followUpDate}
// //                 onChange={handleChange}
// //                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
// //               />
// //               <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
// //                 <FaCalendarAlt />
// //               </div>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Diagnosis */}
// //         <div className="mb-6">
// //           <label htmlFor="diagnosis" className="block text-gray-700 font-medium mb-2">
// //             Diagnosis
// //           </label>
// //           <textarea
// //             id="diagnosis"
// //             name="diagnosis"
// //             value={formData.diagnosis}
// //             onChange={handleChange}
// //             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[120px]"
// //             placeholder="e.g., Acute Bronchitis"
// //             required
// //           ></textarea>
// //         </div>

// //         {/* Treatment */}
// //         <div className="mb-6">
// //           <label htmlFor="treatment" className="block text-gray-700 font-medium mb-2">
// //             Treatment Plan
// //           </label>
// //           <textarea
// //             id="treatment"
// //             name="treatment"
// //             value={formData.treatment}
// //             onChange={handleChange}
// //             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[120px]"
// //             placeholder="e.g., Rest, fluids, antibiotics course."
// //             required
// //           ></textarea>
// //         </div>

// //         {/* Medications */}
// //         <div className="mb-6">
// //           <div className="flex items-center justify-between mb-4">
// //             <label className="block text-gray-700 font-medium flex items-center">
// //               <FaPills className="mr-2 text-blue-600" />
// //               Medications
// //             </label>
// //             <span className="text-sm text-gray-500">{formData.medications.length} added</span>
// //           </div>

// //           <div className="space-y-3 mb-4">
// //             {formData.medications.map((med, index) => (
// //               <div key={index} className="flex items-center justify-between bg-blue-50 p-3 rounded-lg border border-blue-100">
// //                 <div>
// //                   <p className="font-medium text-gray-800">{med.name}</p>
// //                   <p className="text-sm text-gray-600">
// //                     {med.dosage} · {med.frequency}
// //                   </p>
// //                 </div>
// //                 <button
// //                   type="button"
// //                   onClick={() => removeMedication(index)}
// //                   className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition"
// //                 >
// //                   <FaTrash className="text-sm" />
// //                 </button>
// //               </div>
// //             ))}

// //             {formData.medications.length === 0 && (
// //               <div className="text-center py-6 border-2 border-dashed border-gray-300 rounded-lg">
// //                 <FaPills className="mx-auto text-gray-400 text-2xl mb-2" />
// //                 <p className="text-gray-500">No medications added yet</p>
// //               </div>
// //             )}
// //           </div>

// //           <div className="bg-gray-50 p-4 rounded-lg">
// //             <h3 className="font-medium text-gray-700 mb-3">Add New Medication</h3>
// //             <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
// //               <div>
// //                 <label className="block text-sm text-gray-600 mb-1">Medication Name</label>
// //                 <input
// //                   type="text"
// //                   name="name"
// //                   value={newMedication.name}
// //                   onChange={handleMedicationChange}
// //                   className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
// //                   placeholder="e.g., Amoxicillin"
// //                 />
// //               </div>
// //               <div>
// //                 <label className="block text-sm text-gray-600 mb-1">Dosage</label>
// //                 <input
// //                   type="text"
// //                   name="dosage"
// //                   value={newMedication.dosage}
// //                   onChange={handleMedicationChange}
// //                   className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
// //                   placeholder="e.g., 500mg"
// //                 />
// //               </div>
// //               <div>
// //                 <label className="block text-sm text-gray-600 mb-1">Frequency</label>
// //                 <input
// //                   type="text"
// //                   name="frequency"
// //                   value={newMedication.frequency}
// //                   onChange={handleMedicationChange}
// //                   className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
// //                   placeholder="e.g., BID, QD"
// //                 />
// //               </div>
// //             </div>
// //             <button
// //               type="button"
// //               onClick={addMedication}
// //               className="flex items-center justify-center w-full bg-blue-100 hover:bg-blue-200 text-blue-700 font-medium py-2 px-4 rounded-lg transition"
// //               disabled={!newMedication.name || !newMedication.dosage || !newMedication.frequency}
// //             >
// //               <FaPlus className="mr-2" /> Add Medication
// //             </button>
// //           </div>
// //         </div>

// //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// //           {/* Treatment Duration */}
// //           <div className="mb-6">
// //             <label htmlFor="treatmentDuration" className="block text-gray-700 font-medium mb-2">
// //               Treatment Duration
// //             </label>
// //             <input
// //               type="text"
// //               id="treatmentDuration"
// //               name="treatmentDuration"
// //               value={formData.treatmentDuration}
// //               onChange={handleChange}
// //               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
// //               placeholder="e.g., 2 weeks, 1 month"
// //             />
// //           </div>

// //           {/* Notes */}
// //           <div className="mb-6">
// //             <label htmlFor="notes" className="block text-gray-700 font-medium mb-2">
// //               Additional Notes
// //             </label>
// //             <textarea
// //               id="notes"
// //               name="notes"
// //               value={formData.notes}
// //               onChange={handleChange}
// //               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[100px]"
// //               placeholder="Any other relevant details or observations."
// //             ></textarea>
// //           </div>
// //         </div>

// //         {/* Status Messages */}
// //         <div className="mt-8">
// //           {error && (
// //             <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-center">
// //               <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
// //                 <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
// //               </svg>
// //               {error}
// //             </div>
// //           )}

// //           {successMessage && (
// //             <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4 flex items-center">
// //               <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
// //                 <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
// //               </svg>
// //               {successMessage}
// //             </div>
// //           )}

// //           <button
// //             type="submit"
// //             className={`w-full py-3 px-6 rounded-lg font-medium text-white transition ${
// //               isLoading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
// //             }`}
// //             disabled={isLoading}
// //           >
// //             {isLoading ? (
// //               <div className="flex items-center justify-center">
// //                 <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
// //                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
// //                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
// //                 </svg>
// //                 {initialData.id ? 'Updating...' : 'Adding...'}
// //               </div>
// //             ) : initialData.id ? (
// //               'Update Medical Record'
// //             ) : (
// //               'Add Medical Record'
// //             )}
// //           </button>
// //         </div>
// //       </form>
// //     </div>
// //   );
// // };

// // export default AddRecordForm;



// // src/components/doctor/AddRecordForm.js
// import React, { useState, useEffect } from 'react';
// import { FaPlus, FaTrash, FaCalendarAlt, FaPills, FaFileMedicalAlt, FaUserInjured } from 'react-icons/fa';

// const AddRecordForm = ({ patientId, onSubmit, isLoading, error, initialData = {}, successMessage }) => {
//   const [formData, setFormData] = useState({
//     patientId: patientId || initialData.patientId || '',
//     recordDate: initialData.recordDate || new Date().toISOString().split('T')[0],
//     diagnosis: initialData.diagnosis || '',
//     treatment: initialData.treatment || '',
//     medications: initialData.medications || [],
//     notes: initialData.notes || '',
//     treatmentDuration: initialData.treatmentDuration || '',
//     followUpDate: initialData.followUpDate || '',
//   });

//   const [newMedication, setNewMedication] = useState({ name: '', dosage: '', frequency: '' });

//   useEffect(() => {
//     if (initialData.id) {
//       setFormData({
//         patientId: initialData.patientId || '',
//         recordDate: initialData.recordDate || new Date().toISOString().split('T')[0],
//         diagnosis: initialData.diagnosis || '',
//         treatment: initialData.treatment || '',
//         medications: initialData.medications || [],
//         notes: initialData.notes || '',
//         treatmentDuration: initialData.treatmentDuration || '',
//         followUpDate: initialData.followUpDate || '',
//       });
//     }
//   }, [initialData]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleMedicationChange = (e) => {
//     const { name, value } = e.target;
//     setNewMedication((prev) => ({ ...prev, [name]: value }));
//   };

//   const addMedication = () => {
//     if (newMedication.name && newMedication.dosage && newMedication.frequency) {
//       setFormData((prev) => ({
//         ...prev,
//         medications: [...prev.medications, newMedication],
//       }));
//       setNewMedication({ name: '', dosage: '', frequency: '' });
//     }
//   };

//   const removeMedication = (index) => {
//     setFormData((prev) => ({
//       ...prev,
//       medications: prev.medications.filter((_, i) => i !== index),
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     onSubmit(formData);
//   };

//   return (
//     <div className="bg-white rounded-xl shadow-xl max-w-4xl mx-auto my-8 overflow-hidden">
//       <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white p-6">
//         <div className="flex items-center">
//           <FaFileMedicalAlt className="text-3xl mr-3" />
//           <div>
//             <h2 className="text-2xl font-bold">Add New Medical Record</h2>
//             <p className="text-blue-100 mt-1">
//               Create a new medical record for the patient
//             </p>
//           </div>
//         </div>
//       </div>

//       <form onSubmit={handleSubmit} className="p-6">
//         {/* Patient ID */}
//         <div className="mb-6">
//           <label htmlFor="patientId" className="block text-gray-700 font-medium mb-2 flex items-center">
//             <FaUserInjured className="mr-2 text-blue-600" />
//             Patient ID
//           </label>
//           <div className="relative">
//             <input
//               type="text"
//               id="patientId"
//               name="patientId"
//               value={formData.patientId}
//               onChange={handleChange}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//               placeholder="PAT001"
//               required
//               disabled={!!patientId || !!initialData.patientId}
//             />
//             <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
//               <FaUserInjured />
//             </div>
//           </div>
//           <p className="text-sm text-gray-500 mt-1">Patient identifier from QR scan</p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {/* Record Date */}
//           <div className="mb-6">
//             <label htmlFor="recordDate" className="block text-gray-700 font-medium mb-2 flex items-center">
//               <FaCalendarAlt className="mr-2 text-blue-600" />
//               Record Date
//             </label>
//             <div className="relative">
//               <input
//                 type="date"
//                 id="recordDate"
//                 name="recordDate"
//                 value={formData.recordDate}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//                 required
//               />
//               <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
//                 <FaCalendarAlt />
//               </div>
//             </div>
//           </div>

//           {/* Follow-up Date */}
//           <div className="mb-6">
//             <label htmlFor="followUpDate" className="block text-gray-700 font-medium mb-2 flex items-center">
//               <FaCalendarAlt className="mr-2 text-blue-600" />
//               Follow-up Date
//             </label>
//             <div className="relative">
//               <input
//                 type="date"
//                 id="followUpDate"
//                 name="followUpDate"
//                 value={formData.followUpDate}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//               />
//               <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
//                 <FaCalendarAlt />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Diagnosis */}
//         <div className="mb-6">
//           <label htmlFor="diagnosis" className="block text-gray-700 font-medium mb-2">
//             Diagnosis
//           </label>
//           <textarea
//             id="diagnosis"
//             name="diagnosis"
//             value={formData.diagnosis}
//             onChange={handleChange}
//             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[120px]"
//             placeholder="e.g., Acute Bronchitis"
//             required
//           ></textarea>
//         </div>

//         {/* Treatment */}
//         <div className="mb-6">
//           <label htmlFor="treatment" className="block text-gray-700 font-medium mb-2">
//             Treatment Plan
//           </label>
//           <textarea
//             id="treatment"
//             name="treatment"
//             value={formData.treatment}
//             onChange={handleChange}
//             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[120px]"
//             placeholder="e.g., Rest, fluids, antibiotics course."
//             required
//           ></textarea>
//         </div>

//         {/* Medications */}
//         <div className="mb-6">
//           <div className="flex items-center justify-between mb-4">
//             <label className="block text-gray-700 font-medium flex items-center">
//               <FaPills className="mr-2 text-blue-600" />
//               Medications
//             </label>
//             <span className="text-sm text-gray-500">{formData.medications.length} added</span>
//           </div>

//           <div className="space-y-3 mb-4">
//             {formData.medications.map((med, index) => (
//               <div key={index} className="flex items-center justify-between bg-blue-50 p-3 rounded-lg border border-blue-100">
//                 <div>
//                   <p className="font-medium text-gray-800">{med.name}</p>
//                   <p className="text-sm text-gray-600">
//                     {med.dosage} · {med.frequency}
//                   </p>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => removeMedication(index)}
//                   className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition"
//                 >
//                   <FaTrash className="text-sm" />
//                 </button>
//               </div>
//             ))}

//             {formData.medications.length === 0 && (
//               <div className="text-center py-6 border-2 border-dashed border-gray-300 rounded-lg">
//                 <FaPills className="mx-auto text-gray-400 text-2xl mb-2" />
//                 <p className="text-gray-500">No medications added yet</p>
//               </div>
//             )}
//           </div>

//           <div className="bg-gray-50 p-4 rounded-lg">
//             <h3 className="font-medium text-gray-700 mb-3">Add New Medication</h3>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
//               <div>
//                 <label className="block text-sm text-gray-600 mb-1">Medication Name</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={newMedication.name}
//                   onChange={handleMedicationChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//                   placeholder="e.g., Amoxicillin"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm text-gray-600 mb-1">Dosage</label>
//                 <input
//                   type="text"
//                   name="dosage"
//                   value={newMedication.dosage}
//                   onChange={handleMedicationChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//                   placeholder="e.g., 500mg"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm text-gray-600 mb-1">Frequency</label>
//                 <input
//                   type="text"
//                   name="frequency"
//                   value={newMedication.frequency}
//                   onChange={handleMedicationChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//                   placeholder="e.g., BID, QD"
//                 />
//               </div>
//             </div>
//             <button
//               type="button"
//               onClick={addMedication}
//               className="flex items-center justify-center w-full bg-blue-100 hover:bg-blue-200 text-blue-700 font-medium py-2 px-4 rounded-lg transition"
//               disabled={!newMedication.name || !newMedication.dosage || !newMedication.frequency}
//             >
//               <FaPlus className="mr-2" /> Add Medication
//             </button>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {/* Treatment Duration */}
//           <div className="mb-6">
//             <label htmlFor="treatmentDuration" className="block text-gray-700 font-medium mb-2">
//               Treatment Duration
//             </label>
//             <input
//               type="text"
//               id="treatmentDuration"
//               name="treatmentDuration"
//               value={formData.treatmentDuration}
//               onChange={handleChange}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//               placeholder="e.g., 2 weeks, 1 month"
//             />
//           </div>

//           {/* Notes */}
//           <div className="mb-6">
//             <label htmlFor="notes" className="block text-gray-700 font-medium mb-2">
//               Additional Notes
//             </label>
//             <textarea
//               id="notes"
//               name="notes"
//               value={formData.notes}
//               onChange={handleChange}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[100px]"
//               placeholder="Any other relevant details or observations."
//             ></textarea>
//           </div>
//         </div>

//         {/* Status Messages */}
//         <div className="mt-8">
//           {error && (
//             <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-center">
//               <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//                 <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
//               </svg>
//               {error}
//             </div>
//           )}

//           {successMessage && (
//             <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4 flex items-center">
//               <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//                 <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//               </svg>
//               {successMessage}
//             </div>
//           )}

//           <button
//             type="submit"
//             className={`w-full py-3 px-6 rounded-lg font-medium text-white transition ${
//               isLoading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
//             }`}
//             disabled={isLoading}
//           >
//             {isLoading ? (
//               <div className="flex items-center justify-center">
//                 <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                 </svg>
//                 Adding Medical Record...
//               </div>
//             ) : (
//               'Add Medical Record'
//             )}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default AddRecordForm;









// import React, { useState, useEffect } from 'react';
// import { FaPlus, FaTrash, FaCalendarAlt, FaPills, FaFileMedicalAlt, FaUserInjured, FaSearch } from 'react-icons/fa';
// // import { useMedical } from '../contexts/MedicalContext';
// import { useMedical } from '../../contexts/MedicalContext';

// const AddRecordForm = ({ onSubmit, isLoading, error, initialData = {}, successMessage, onCancel }) => {
//   const { doctorPatients, fetchDoctorPatients } = useMedical();
//   const [formData, setFormData] = useState({
//     patient_id: initialData.patient_id || '',
//     record_date: initialData.record_date || new Date().toISOString().split('T')[0],
//     diagnosis: initialData.diagnosis || '',
//     treatment: initialData.treatment || '',
//     medications: initialData.medications || [],
//     notes: initialData.notes || '',
//     treatment_duration: initialData.treatment_duration || '',
//     follow_up_date: initialData.follow_up_date || '',
//   });

//   const [newMedication, setNewMedication] = useState({ name: '', dosage: '', frequency: '' });
//   const [searchTerm, setSearchTerm] = useState('');
//   const [showPatientDropdown, setShowPatientDropdown] = useState(false);

//   useEffect(() => {
//     // Fetch patients when component mounts
//     fetchDoctorPatients();
//   }, [fetchDoctorPatients]);

//   useEffect(() => {
//     if (initialData.record_id) {
//       setFormData({
//         patient_id: initialData.patient_id || '',
//         record_date: initialData.record_date || new Date().toISOString().split('T')[0],
//         diagnosis: initialData.diagnosis || '',
//         treatment: initialData.treatment || '',
//         medications: initialData.medications || [],
//         notes: initialData.notes || '',
//         treatment_duration: initialData.treatment_duration || '',
//         follow_up_date: initialData.follow_up_date || '',
//       });
//     }
//   }, [initialData]);

//   // Filter patients based on search
//   const filteredPatients = doctorPatients.filter(patient =>
//     patient.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     patient.mobile_number.includes(searchTerm) ||
//     patient.village.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleMedicationChange = (e) => {
//     const { name, value } = e.target;
//     setNewMedication((prev) => ({ ...prev, [name]: value }));
//   };

//   const addMedication = () => {
//     if (newMedication.name && newMedication.dosage && newMedication.frequency) {
//       setFormData((prev) => ({
//         ...prev,
//         medications: [...prev.medications, newMedication],
//       }));
//       setNewMedication({ name: '', dosage: '', frequency: '' });
//     }
//   };

//   const removeMedication = (index) => {
//     setFormData((prev) => ({
//       ...prev,
//       medications: prev.medications.filter((_, i) => i !== index),
//     }));
//   };

//   const handlePatientSelect = (patient) => {
//     setFormData(prev => ({ ...prev, patient_id: patient.patient_id }));
//     setSearchTerm(patient.full_name);
//     setShowPatientDropdown(false);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
    
//     // Validate required fields
//     if (!formData.patient_id) {
//       alert('Please select a patient');
//       return;
//     }
//     if (!formData.diagnosis || !formData.treatment) {
//       alert('Please fill in diagnosis and treatment');
//       return;
//     }

//     onSubmit(formData);
//   };

//   const getSelectedPatientName = () => {
//     if (!formData.patient_id) return '';
//     const patient = doctorPatients.find(p => p.patient_id === formData.patient_id);
//     return patient ? `${patient.full_name} (${patient.village})` : '';
//   };

//   return (
//     <div className="bg-white rounded-xl shadow-xl max-w-4xl mx-auto my-8 overflow-hidden">
//       <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white p-6">
//         <div className="flex items-center justify-between">
//           <div className="flex items-center">
//             <FaFileMedicalAlt className="text-3xl mr-3" />
//             <div>
//               <h2 className="text-2xl font-bold">
//                 {initialData.record_id ? 'Update Medical Record' : 'Add New Medical Record'}
//               </h2>
//               <p className="text-blue-100 mt-1">
//                 {initialData.record_id ? 'Update existing medical record' : 'Create a new medical record for the patient'}
//               </p>
//             </div>
//           </div>
//           {onCancel && (
//             <button
//               onClick={onCancel}
//               className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition"
//             >
//               Cancel
//             </button>
//           )}
//         </div>
//       </div>

//       <form onSubmit={handleSubmit} className="p-6">
//         {/* Patient Selection */}
//         <div className="mb-6">
//           <label htmlFor="patient_search" className="block text-gray-700 font-medium mb-2 flex items-center">
//             <FaUserInjured className="mr-2 text-blue-600" />
//             Select Patient *
//           </label>
//           <div className="relative">
//             <input
//               type="text"
//               id="patient_search"
//               value={searchTerm}
//               onChange={(e) => {
//                 setSearchTerm(e.target.value);
//                 setShowPatientDropdown(true);
//               }}
//               onFocus={() => setShowPatientDropdown(true)}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//               placeholder="Search patients by name, mobile, or village..."
//               required
//             />
//             <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
//               <FaSearch />
//             </div>
            
//             {/* Patient Dropdown */}
//             {showPatientDropdown && filteredPatients.length > 0 && (
//               <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
//                 {filteredPatients.map((patient) => (
//                   <div
//                     key={patient.patient_id}
//                     onClick={() => handlePatientSelect(patient)}
//                     className="px-4 py-3 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0"
//                   >
//                     <div className="font-medium text-gray-800">{patient.full_name}</div>
//                     <div className="text-sm text-gray-600">
//                       {patient.mobile_number} • {patient.village}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
          
//           {/* Selected Patient Display */}
//           {formData.patient_id && (
//             <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded-lg">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <span className="font-medium text-green-800">Selected: </span>
//                   <span className="text-green-700">{getSelectedPatientName()}</span>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setFormData(prev => ({ ...prev, patient_id: '' }));
//                     setSearchTerm('');
//                   }}
//                   className="text-red-500 hover:text-red-700 text-sm"
//                 >
//                   Change
//                 </button>
//               </div>
//             </div>
//           )}

//           {doctorPatients.length === 0 && !isLoading && (
//             <div className="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
//               <p className="text-yellow-700 text-sm">
//                 No patients found. You need to have treated patients to add medical records.
//               </p>
//             </div>
//           )}
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {/* Record Date */}
//           <div className="mb-6">
//             <label htmlFor="record_date" className="block text-gray-700 font-medium mb-2 flex items-center">
//               <FaCalendarAlt className="mr-2 text-blue-600" />
//               Record Date *
//             </label>
//             <div className="relative">
//               <input
//                 type="date"
//                 id="record_date"
//                 name="record_date"
//                 value={formData.record_date}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//                 required
//               />
//               <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
//                 <FaCalendarAlt />
//               </div>
//             </div>
//           </div>

//           {/* Follow-up Date */}
//           <div className="mb-6">
//             <label htmlFor="follow_up_date" className="block text-gray-700 font-medium mb-2 flex items-center">
//               <FaCalendarAlt className="mr-2 text-blue-600" />
//               Follow-up Date
//             </label>
//             <div className="relative">
//               <input
//                 type="date"
//                 id="follow_up_date"
//                 name="follow_up_date"
//                 value={formData.follow_up_date}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//                 min={formData.record_date}
//               />
//               <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
//                 <FaCalendarAlt />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Diagnosis */}
//         <div className="mb-6">
//           <label htmlFor="diagnosis" className="block text-gray-700 font-medium mb-2">
//             Diagnosis *
//           </label>
//           <textarea
//             id="diagnosis"
//             name="diagnosis"
//             value={formData.diagnosis}
//             onChange={handleChange}
//             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[120px]"
//             placeholder="e.g., Acute Bronchitis, Hypertension, Diabetes Type 2..."
//             required
//           ></textarea>
//         </div>

//         {/* Treatment */}
//         <div className="mb-6">
//           <label htmlFor="treatment" className="block text-gray-700 font-medium mb-2">
//             Treatment Plan *
//           </label>
//           <textarea
//             id="treatment"
//             name="treatment"
//             value={formData.treatment}
//             onChange={handleChange}
//             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[120px]"
//             placeholder="e.g., Rest, fluids, antibiotics course. Monitor blood pressure regularly..."
//             required
//           ></textarea>
//         </div>

//         {/* Medications */}
//         <div className="mb-6">
//           <div className="flex items-center justify-between mb-4">
//             <label className="block text-gray-700 font-medium flex items-center">
//               <FaPills className="mr-2 text-blue-600" />
//               Medications
//             </label>
//             <span className="text-sm text-gray-500">{formData.medications.length} added</span>
//           </div>

//           <div className="space-y-3 mb-4">
//             {formData.medications.map((med, index) => (
//               <div key={index} className="flex items-center justify-between bg-blue-50 p-3 rounded-lg border border-blue-100">
//                 <div>
//                   <p className="font-medium text-gray-800">{med.name}</p>
//                   <p className="text-sm text-gray-600">
//                     {med.dosage} · {med.frequency}
//                   </p>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => removeMedication(index)}
//                   className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition"
//                 >
//                   <FaTrash className="text-sm" />
//                 </button>
//               </div>
//             ))}

//             {formData.medications.length === 0 && (
//               <div className="text-center py-6 border-2 border-dashed border-gray-300 rounded-lg">
//                 <FaPills className="mx-auto text-gray-400 text-2xl mb-2" />
//                 <p className="text-gray-500">No medications added yet</p>
//               </div>
//             )}
//           </div>

//           <div className="bg-gray-50 p-4 rounded-lg">
//             <h3 className="font-medium text-gray-700 mb-3">Add New Medication</h3>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
//               <div>
//                 <label className="block text-sm text-gray-600 mb-1">Medication Name</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={newMedication.name}
//                   onChange={handleMedicationChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//                   placeholder="e.g., Amoxicillin"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm text-gray-600 mb-1">Dosage</label>
//                 <input
//                   type="text"
//                   name="dosage"
//                   value={newMedication.dosage}
//                   onChange={handleMedicationChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//                   placeholder="e.g., 500mg"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm text-gray-600 mb-1">Frequency</label>
//                 <input
//                   type="text"
//                   name="frequency"
//                   value={newMedication.frequency}
//                   onChange={handleMedicationChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//                   placeholder="e.g., BID, QD"
//                 />
//               </div>
//             </div>
//             <button
//               type="button"
//               onClick={addMedication}
//               className="flex items-center justify-center w-full bg-blue-100 hover:bg-blue-200 text-blue-700 font-medium py-2 px-4 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
//               disabled={!newMedication.name || !newMedication.dosage || !newMedication.frequency}
//             >
//               <FaPlus className="mr-2" /> Add Medication
//             </button>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {/* Treatment Duration */}
//           <div className="mb-6">
//             <label htmlFor="treatment_duration" className="block text-gray-700 font-medium mb-2">
//               Treatment Duration
//             </label>
//             <input
//               type="text"
//               id="treatment_duration"
//               name="treatment_duration"
//               value={formData.treatment_duration}
//               onChange={handleChange}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//               placeholder="e.g., 2 weeks, 1 month"
//             />
//           </div>

//           {/* Notes */}
//           <div className="mb-6">
//             <label htmlFor="notes" className="block text-gray-700 font-medium mb-2">
//               Additional Notes
//             </label>
//             <textarea
//               id="notes"
//               name="notes"
//               value={formData.notes}
//               onChange={handleChange}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[100px]"
//               placeholder="Any other relevant details or observations."
//             ></textarea>
//           </div>
//         </div>

//         {/* Status Messages */}
//         <div className="mt-8">
//           {error && (
//             <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-center">
//               <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//                 <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
//               </svg>
//               {error.message || error}
//             </div>
//           )}

//           {successMessage && (
//             <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4 flex items-center">
//               <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//                 <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//               </svg>
//               {successMessage}
//             </div>
//           )}

//           <div className="flex gap-4">
//             {onCancel && (
//               <button
//                 type="button"
//                 onClick={onCancel}
//                 className="flex-1 py-3 px-6 rounded-lg font-medium text-gray-700 bg-gray-200 hover:bg-gray-300 transition"
//               >
//                 Cancel
//               </button>
//             )}
//             <button
//               type="submit"
//               className={`flex-1 py-3 px-6 rounded-lg font-medium text-white transition ${
//                 isLoading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
//               }`}
//               disabled={isLoading || !formData.patient_id}
//             >
//               {isLoading ? (
//                 <div className="flex items-center justify-center">
//                   <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                   </svg>
//                   {initialData.record_id ? 'Updating...' : 'Adding Medical Record...'}
//                 </div>
//               ) : (
//                 initialData.record_id ? 'Update Medical Record' : 'Add Medical Record'
//               )}
//             </button>
//           </div>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default AddRecordForm;


// import React, { useState, useEffect } from 'react';
// import { FaPlus, FaTrash, FaCalendarAlt, FaPills, FaFileMedicalAlt, FaUserInjured, FaSearch } from 'react-icons/fa';
// import { useMedical } from '../../contexts/MedicalContext';

// const AddRecordForm = ({ onSubmit, isLoading, error, initialData = {}, successMessage, onCancel }) => {
//   const { doctorPatients, fetchDoctorPatients } = useMedical();
//   const [formData, setFormData] = useState({
//     patient_id: initialData.patient_id || '',
//     record_date: initialData.record_date || new Date().toISOString().split('T')[0],
//     diagnosis: initialData.diagnosis || '',
//     treatment: initialData.treatment || '',
//     medications: initialData.medications || [],
//     notes: initialData.notes || '',
//     treatment_duration: initialData.treatment_duration || '',
//     follow_up_date: initialData.follow_up_date || '',
//   });

//   const [newMedication, setNewMedication] = useState({ name: '', dosage: '', frequency: '' });
//   const [searchTerm, setSearchTerm] = useState('');
//   const [showPatientDropdown, setShowPatientDropdown] = useState(false);
//   const [localLoading, setLocalLoading] = useState(false);

//   useEffect(() => {
//     // Fetch patients when component mounts
//     const loadPatients = async () => {
//       setLocalLoading(true);
//       try {
//         await fetchDoctorPatients();
//       } catch (err) {
//         console.error('Failed to fetch patients:', err);
//       } finally {
//         setLocalLoading(false);
//       }
//     };
    
//     loadPatients();
//   }, [fetchDoctorPatients]);

//   useEffect(() => {
//     if (initialData.record_id) {
//       setFormData({
//         patient_id: initialData.patient_id || '',
//         record_date: initialData.record_date || new Date().toISOString().split('T')[0],
//         diagnosis: initialData.diagnosis || '',
//         treatment: initialData.treatment || '',
//         medications: initialData.medications || [],
//         notes: initialData.notes || '',
//         treatment_duration: initialData.treatment_duration || '',
//         follow_up_date: initialData.follow_up_date || '',
//       });
//     }
//   }, [initialData]);

//   // Filter patients based on search
//   const filteredPatients = doctorPatients?.filter(patient =>
//     patient.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     patient.mobile_number?.includes(searchTerm) ||
//     patient.village?.toLowerCase().includes(searchTerm.toLowerCase())
//   ) || [];

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleMedicationChange = (e) => {
//     const { name, value } = e.target;
//     setNewMedication((prev) => ({ ...prev, [name]: value }));
//   };

//   const addMedication = () => {
//     if (newMedication.name && newMedication.dosage && newMedication.frequency) {
//       setFormData((prev) => ({
//         ...prev,
//         medications: [...prev.medications, { ...newMedication }],
//       }));
//       setNewMedication({ name: '', dosage: '', frequency: '' });
//     }
//   };

//   const removeMedication = (index) => {
//     setFormData((prev) => ({
//       ...prev,
//       medications: prev.medications.filter((_, i) => i !== index),
//     }));
//   };

//   const handlePatientSelect = (patient) => {
//     setFormData(prev => ({ ...prev, patient_id: patient.patient_id }));
//     setSearchTerm(patient.full_name || '');
//     setShowPatientDropdown(false);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
    
//     // Validate required fields
//     if (!formData.patient_id) {
//       alert('Please select a patient');
//       return;
//     }
//     if (!formData.diagnosis || !formData.treatment) {
//       alert('Please fill in diagnosis and treatment');
//       return;
//     }

//     onSubmit(formData);
//   };

//   const getSelectedPatientName = () => {
//     if (!formData.patient_id) return '';
//     const patient = doctorPatients?.find(p => p.patient_id === formData.patient_id);
//     return patient ? `${patient.full_name || 'Unknown'} (${patient.village || 'Unknown location'})` : '';
//   };

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (!event.target.closest('.patient-search-container')) {
//         setShowPatientDropdown(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   return (
//     <div className="bg-white rounded-xl shadow-xl max-w-4xl mx-auto my-8 overflow-hidden">
//       <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white p-6">
//         <div className="flex items-center justify-between">
//           <div className="flex items-center">
//             <FaFileMedicalAlt className="text-3xl mr-3" />
//             <div>
//               <h2 className="text-2xl font-bold">
//                 {initialData.record_id ? 'Update Medical Record' : 'Add New Medical Record'}
//               </h2>
//               <p className="text-blue-100 mt-1">
//                 {initialData.record_id ? 'Update existing medical record' : 'Create a new medical record for the patient'}
//               </p>
//             </div>
//           </div>
//           {onCancel && (
//             <button
//               onClick={onCancel}
//               className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition"
//             >
//               Cancel
//             </button>
//           )}
//         </div>
//       </div>

//       <form onSubmit={handleSubmit} className="p-6">
//         {/* Patient Selection */}
//         <div className="mb-6 patient-search-container">
//           <label htmlFor="patient_search" className="block text-gray-700 font-medium mb-2 flex items-center">
//             <FaUserInjured className="mr-2 text-blue-600" />
//             Select Patient *
//           </label>
//           <div className="relative">
//             <input
//               type="text"
//               id="patient_search"
//               value={searchTerm}
//               onChange={(e) => {
//                 setSearchTerm(e.target.value);
//                 setShowPatientDropdown(true);
//               }}
//               onFocus={() => setShowPatientDropdown(true)}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//               placeholder="Search patients by name, mobile, or village..."
//               required
//               disabled={localLoading}
//             />
//             <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
//               {localLoading ? (
//                 <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
//               ) : (
//                 <FaSearch />
//               )}
//             </div>
            
//             {/* Patient Dropdown */}
//             {showPatientDropdown && filteredPatients.length > 0 && (
//               <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
//                 {filteredPatients.map((patient) => (
//                   <div
//                     key={patient.patient_id}
//                     onClick={() => handlePatientSelect(patient)}
//                     className="px-4 py-3 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors"
//                   >
//                     <div className="font-medium text-gray-800">{patient.full_name || 'Unknown Patient'}</div>
//                     <div className="text-sm text-gray-600">
//                       {patient.mobile_number || 'No phone'} • {patient.village || 'Unknown location'}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
          
//           {/* Selected Patient Display */}
//           {formData.patient_id && (
//             <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded-lg">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <span className="font-medium text-green-800">Selected: </span>
//                   <span className="text-green-700">{getSelectedPatientName()}</span>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setFormData(prev => ({ ...prev, patient_id: '' }));
//                     setSearchTerm('');
//                   }}
//                   className="text-red-500 hover:text-red-700 text-sm font-medium"
//                 >
//                   Change
//                 </button>
//               </div>
//             </div>
//           )}

//           {doctorPatients?.length === 0 && !localLoading && (
//             <div className="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
//               <p className="text-yellow-700 text-sm">
//                 No patients found. You need to have treated patients to add medical records.
//               </p>
//             </div>
//           )}

//           {localLoading && (
//             <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
//               <p className="text-blue-700 text-sm flex items-center">
//                 <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-blue-500 mr-2"></div>
//                 Loading patients...
//               </p>
//             </div>
//           )}
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {/* Record Date */}
//           <div className="mb-6">
//             <label htmlFor="record_date" className="block text-gray-700 font-medium mb-2 flex items-center">
//               <FaCalendarAlt className="mr-2 text-blue-600" />
//               Record Date *
//             </label>
//             <div className="relative">
//               <input
//                 type="date"
//                 id="record_date"
//                 name="record_date"
//                 value={formData.record_date}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//                 required
//               />
//               <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
//                 <FaCalendarAlt />
//               </div>
//             </div>
//           </div>

//           {/* Follow-up Date */}
//           <div className="mb-6">
//             <label htmlFor="follow_up_date" className="block text-gray-700 font-medium mb-2 flex items-center">
//               <FaCalendarAlt className="mr-2 text-blue-600" />
//               Follow-up Date
//             </label>
//             <div className="relative">
//               <input
//                 type="date"
//                 id="follow_up_date"
//                 name="follow_up_date"
//                 value={formData.follow_up_date}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//                 min={formData.record_date}
//               />
//               <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
//                 <FaCalendarAlt />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Diagnosis */}
//         <div className="mb-6">
//           <label htmlFor="diagnosis" className="block text-gray-700 font-medium mb-2">
//             Diagnosis *
//           </label>
//           <textarea
//             id="diagnosis"
//             name="diagnosis"
//             value={formData.diagnosis}
//             onChange={handleChange}
//             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[120px]"
//             placeholder="e.g., Acute Bronchitis, Hypertension, Diabetes Type 2..."
//             required
//           ></textarea>
//         </div>

//         {/* Treatment */}
//         <div className="mb-6">
//           <label htmlFor="treatment" className="block text-gray-700 font-medium mb-2">
//             Treatment Plan *
//           </label>
//           <textarea
//             id="treatment"
//             name="treatment"
//             value={formData.treatment}
//             onChange={handleChange}
//             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[120px]"
//             placeholder="e.g., Rest, fluids, antibiotics course. Monitor blood pressure regularly..."
//             required
//           ></textarea>
//         </div>

//         {/* Medications */}
//         <div className="mb-6">
//           <div className="flex items-center justify-between mb-4">
//             <label className="block text-gray-700 font-medium flex items-center">
//               <FaPills className="mr-2 text-blue-600" />
//               Medications
//             </label>
//             <span className="text-sm text-gray-500">{formData.medications.length} added</span>
//           </div>

//           <div className="space-y-3 mb-4">
//             {formData.medications.map((med, index) => (
//               <div key={index} className="flex items-center justify-between bg-blue-50 p-3 rounded-lg border border-blue-100">
//                 <div>
//                   <p className="font-medium text-gray-800">{med.name}</p>
//                   <p className="text-sm text-gray-600">
//                     {med.dosage} · {med.frequency}
//                   </p>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => removeMedication(index)}
//                   className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition"
//                   aria-label={`Remove ${med.name}`}
//                 >
//                   <FaTrash className="text-sm" />
//                 </button>
//               </div>
//             ))}

//             {formData.medications.length === 0 && (
//               <div className="text-center py-6 border-2 border-dashed border-gray-300 rounded-lg">
//                 <FaPills className="mx-auto text-gray-400 text-2xl mb-2" />
//                 <p className="text-gray-500">No medications added yet</p>
//               </div>
//             )}
//           </div>

//           <div className="bg-gray-50 p-4 rounded-lg">
//             <h3 className="font-medium text-gray-700 mb-3">Add New Medication</h3>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
//               <div>
//                 <label className="block text-sm text-gray-600 mb-1">Medication Name *</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={newMedication.name}
//                   onChange={handleMedicationChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//                   placeholder="e.g., Amoxicillin"
//                   required
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm text-gray-600 mb-1">Dosage *</label>
//                 <input
//                   type="text"
//                   name="dosage"
//                   value={newMedication.dosage}
//                   onChange={handleMedicationChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//                   placeholder="e.g., 500mg"
//                   required
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm text-gray-600 mb-1">Frequency *</label>
//                 <input
//                   type="text"
//                   name="frequency"
//                   value={newMedication.frequency}
//                   onChange={handleMedicationChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//                   placeholder="e.g., BID, QD"
//                   required
//                 />
//               </div>
//             </div>
//             <button
//               type="button"
//               onClick={addMedication}
//               className="flex items-center justify-center w-full bg-blue-100 hover:bg-blue-200 text-blue-700 font-medium py-2 px-4 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
//               disabled={!newMedication.name || !newMedication.dosage || !newMedication.frequency}
//             >
//               <FaPlus className="mr-2" /> Add Medication
//             </button>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {/* Treatment Duration */}
//           <div className="mb-6">
//             <label htmlFor="treatment_duration" className="block text-gray-700 font-medium mb-2">
//               Treatment Duration
//             </label>
//             <input
//               type="text"
//               id="treatment_duration"
//               name="treatment_duration"
//               value={formData.treatment_duration}
//               onChange={handleChange}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//               placeholder="e.g., 2 weeks, 1 month"
//             />
//           </div>

//           {/* Notes */}
//           <div className="mb-6">
//             <label htmlFor="notes" className="block text-gray-700 font-medium mb-2">
//               Additional Notes
//             </label>
//             <textarea
//               id="notes"
//               name="notes"
//               value={formData.notes}
//               onChange={handleChange}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[100px]"
//               placeholder="Any other relevant details or observations."
//             ></textarea>
//           </div>
//         </div>

//         {/* Status Messages */}
//         <div className="mt-8">
//           {error && (
//             <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-center">
//               <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//                 <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
//               </svg>
//               {error.message || error}
//             </div>
//           )}

//           {successMessage && (
//             <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4 flex items-center">
//               <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//                 <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//               </svg>
//               {successMessage}
//             </div>
//           )}

//           <div className="flex gap-4">
//             {onCancel && (
//               <button
//                 type="button"
//                 onClick={onCancel}
//                 className="flex-1 py-3 px-6 rounded-lg font-medium text-gray-700 bg-gray-200 hover:bg-gray-300 transition"
//                 disabled={isLoading}
//               >
//                 Cancel
//               </button>
//             )}
//             <button
//               type="submit"
//               className={`flex-1 py-3 px-6 rounded-lg font-medium text-white transition ${
//                 isLoading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
//               }`}
//               disabled={isLoading || !formData.patient_id || !formData.diagnosis || !formData.treatment}
//             >
//               {isLoading ? (
//                 <div className="flex items-center justify-center">
//                   <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                   </svg>
//                   {initialData.record_id ? 'Updating...' : 'Adding Medical Record...'}
//                 </div>
//               ) : (
//                 initialData.record_id ? 'Update Medical Record' : 'Add Medical Record'
//               )}
//             </button>
//           </div>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default AddRecordForm;








// import React, { useState, useEffect, useCallback } from 'react';
// import { FaPlus, FaTrash, FaCalendarAlt, FaPills, FaFileMedicalAlt, FaUserInjured, FaSearch } from 'react-icons/fa';
// import { useMedical } from '../../contexts/MedicalContext';

// const AddRecordForm = ({ onSubmit, isLoading, error, initialData = {}, successMessage, onCancel }) => {
//   const { doctorPatients, fetchDoctorPatients } = useMedical();
//   const [formData, setFormData] = useState({
//     patient_id: initialData.patient_id || '',
//     record_date: initialData.record_date || new Date().toISOString().split('T')[0],
//     diagnosis: initialData.diagnosis || '',
//     treatment: initialData.treatment || '',
//     medications: initialData.medications || [],
//     notes: initialData.notes || '',
//     treatment_duration: initialData.treatment_duration || '',
//     follow_up_date: initialData.follow_up_date || '',
//   });

//   const [newMedication, setNewMedication] = useState({ name: '', dosage: '', frequency: '' });
//   const [searchTerm, setSearchTerm] = useState('');
//   const [showPatientDropdown, setShowPatientDropdown] = useState(false);
//   const [localLoading, setLocalLoading] = useState(false);
//   const [hasFetchedPatients, setHasFetchedPatients] = useState(false);

//   // Memoize the patient loading function
//   // const loadPatients = useCallback(async () => {
//   //   if (hasFetchedPatients) return;
    
//   //   setLocalLoading(true);
//   //   try {
//   //     await fetchDoctorPatients();
//   //     setHasFetchedPatients(true);
//   //   } catch (err) {
//   //     console.error('Failed to fetch patients:', err);
//   //   } finally {
//   //     setLocalLoading(false);
//   //   }
//   // }, [fetchDoctorPatients, hasFetchedPatients]);

//   useEffect(() => {
//   if (!hasFetchedPatients) {
//     const loadPatients = async () => {
//       setLocalLoading(true);
//       try {
//         await fetchDoctorPatients();
//         setHasFetchedPatients(true);
//       } catch (err) {
//         console.error('Failed to fetch patients:', err);
//       } finally {
//         setLocalLoading(false);
//       }
//     };
//     // fetchData();
//     loadPatients();
//   }
// }, [hasFetchedPatients, fetchDoctorPatients]);

//   // Load patients only once when component mounts
//   useEffect(() => {
//     loadPatients();
//   }, [loadPatients]);

//   // Update form data when initialData changes
//   useEffect(() => {
//     if (initialData.record_id) {
//       setFormData({
//         patient_id: initialData.patient_id || '',
//         record_date: initialData.record_date || new Date().toISOString().split('T')[0],
//         diagnosis: initialData.diagnosis || '',
//         treatment: initialData.treatment || '',
//         medications: initialData.medications || [],
//         notes: initialData.notes || '',
//         treatment_duration: initialData.treatment_duration || '',
//         follow_up_date: initialData.follow_up_date || '',
//       });
//     }
//   }, [initialData]);

//   // Filter patients based on search
//   const filteredPatients = doctorPatients?.filter(patient =>
//     patient.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     patient.mobile_number?.includes(searchTerm) ||
//     patient.village?.toLowerCase().includes(searchTerm.toLowerCase())
//   ) || [];

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleMedicationChange = (e) => {
//     const { name, value } = e.target;
//     setNewMedication((prev) => ({ ...prev, [name]: value }));
//   };

//   const addMedication = () => {
//     if (newMedication.name && newMedication.dosage && newMedication.frequency) {
//       setFormData((prev) => ({
//         ...prev,
//         medications: [...prev.medications, { ...newMedication }],
//       }));
//       setNewMedication({ name: '', dosage: '', frequency: '' });
//     }
//   };

//   const removeMedication = (index) => {
//     setFormData((prev) => ({
//       ...prev,
//       medications: prev.medications.filter((_, i) => i !== index),
//     }));
//   };

//   const handlePatientSelect = (patient) => {
//     setFormData(prev => ({ ...prev, patient_id: patient.patient_id }));
//     setSearchTerm(patient.full_name || '');
//     setShowPatientDropdown(false);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
    
//     // Validate required fields
//     if (!formData.patient_id) {
//       alert('Please select a patient');
//       return;
//     }
//     if (!formData.diagnosis || !formData.treatment) {
//       alert('Please fill in diagnosis and treatment');
//       return;
//     }

//     onSubmit(formData);
//   };

//   const getSelectedPatientName = () => {
//     if (!formData.patient_id) return '';
//     const patient = doctorPatients?.find(p => p.patient_id === formData.patient_id);
//     return patient ? `${patient.full_name || 'Unknown'} (${patient.village || 'Unknown location'})` : '';
//   };

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (!event.target.closest('.patient-search-container')) {
//         setShowPatientDropdown(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   return (
//     <div className="bg-white rounded-xl shadow-xl max-w-4xl mx-auto my-8 overflow-hidden">
//       <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white p-6">
//         <div className="flex items-center justify-between">
//           <div className="flex items-center">
//             <FaFileMedicalAlt className="text-3xl mr-3" />
//             <div>
//               <h2 className="text-2xl font-bold">
//                 {initialData.record_id ? 'Update Medical Record' : 'Add New Medical Record'}
//               </h2>
//               <p className="text-blue-100 mt-1">
//                 {initialData.record_id ? 'Update existing medical record' : 'Create a new medical record for the patient'}
//               </p>
//             </div>
//           </div>
//           {onCancel && (
//             <button
//               onClick={onCancel}
//               className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition"
//             >
//               Cancel
//             </button>
//           )}
//         </div>
//       </div>

//       <form onSubmit={handleSubmit} className="p-6">
//         {/* Patient Selection */}
//         <div className="mb-6 patient-search-container">
//           <label htmlFor="patient_search" className="block text-gray-700 font-medium mb-2 flex items-center">
//             <FaUserInjured className="mr-2 text-blue-600" />
//             Select Patient *
//           </label>
//           <div className="relative">
//             <input
//               type="text"
//               id="patient_search"
//               value={searchTerm}
//               onChange={(e) => {
//                 setSearchTerm(e.target.value);
//                 setShowPatientDropdown(true);
//               }}
//               onFocus={() => setShowPatientDropdown(true)}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//               placeholder="Search patients by name, mobile, or village..."
//               required
//               disabled={localLoading}
//             />
//             <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
//               {localLoading ? (
//                 <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
//               ) : (
//                 <FaSearch />
//               )}
//             </div>
            
//             {/* Patient Dropdown */}
//             {showPatientDropdown && filteredPatients.length > 0 && (
//               <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
//                 {filteredPatients.map((patient) => (
//                   <div
//                     key={patient.patient_id}
//                     onClick={() => handlePatientSelect(patient)}
//                     className="px-4 py-3 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors"
//                   >
//                     <div className="font-medium text-gray-800">{patient.full_name || 'Unknown Patient'}</div>
//                     <div className="text-sm text-gray-600">
//                       {patient.mobile_number || 'No phone'} • {patient.village || 'Unknown location'}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
          
//           {/* Selected Patient Display */}
//           {formData.patient_id && (
//             <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded-lg">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <span className="font-medium text-green-800">Selected: </span>
//                   <span className="text-green-700">{getSelectedPatientName()}</span>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setFormData(prev => ({ ...prev, patient_id: '' }));
//                     setSearchTerm('');
//                   }}
//                   className="text-red-500 hover:text-red-700 text-sm font-medium"
//                 >
//                   Change
//                 </button>
//               </div>
//             </div>
//           )}

//           {doctorPatients?.length === 0 && !localLoading && (
//             <div className="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
//               <p className="text-yellow-700 text-sm">
//                 No patients found. You need to have treated patients to add medical records.
//               </p>
//             </div>
//           )}

//           {localLoading && (
//             <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
//               <p className="text-blue-700 text-sm flex items-center">
//                 <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-blue-500 mr-2"></div>
//                 Loading patients...
//               </p>
//             </div>
//           )}
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {/* Record Date */}
//           <div className="mb-6">
//             <label htmlFor="record_date" className="block text-gray-700 font-medium mb-2 flex items-center">
//               <FaCalendarAlt className="mr-2 text-blue-600" />
//               Record Date *
//             </label>
//             <div className="relative">
//               <input
//                 type="date"
//                 id="record_date"
//                 name="record_date"
//                 value={formData.record_date}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//                 required
//               />
//               <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
//                 <FaCalendarAlt />
//               </div>
//             </div>
//           </div>

//           {/* Follow-up Date */}
//           <div className="mb-6">
//             <label htmlFor="follow_up_date" className="block text-gray-700 font-medium mb-2 flex items-center">
//               <FaCalendarAlt className="mr-2 text-blue-600" />
//               Follow-up Date
//             </label>
//             <div className="relative">
//               <input
//                 type="date"
//                 id="follow_up_date"
//                 name="follow_up_date"
//                 value={formData.follow_up_date}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//                 min={formData.record_date}
//               />
//               <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
//                 <FaCalendarAlt />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Diagnosis */}
//         <div className="mb-6">
//           <label htmlFor="diagnosis" className="block text-gray-700 font-medium mb-2">
//             Diagnosis *
//           </label>
//           <textarea
//             id="diagnosis"
//             name="diagnosis"
//             value={formData.diagnosis}
//             onChange={handleChange}
//             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[120px]"
//             placeholder="e.g., Acute Bronchitis, Hypertension, Diabetes Type 2..."
//             required
//           ></textarea>
//         </div>

//         {/* Treatment */}
//         <div className="mb-6">
//           <label htmlFor="treatment" className="block text-gray-700 font-medium mb-2">
//             Treatment Plan *
//           </label>
//           <textarea
//             id="treatment"
//             name="treatment"
//             value={formData.treatment}
//             onChange={handleChange}
//             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[120px]"
//             placeholder="e.g., Rest, fluids, antibiotics course. Monitor blood pressure regularly..."
//             required
//           ></textarea>
//         </div>

//         {/* Medications */}
//         <div className="mb-6">
//           <div className="flex items-center justify-between mb-4">
//             <label className="block text-gray-700 font-medium flex items-center">
//               <FaPills className="mr-2 text-blue-600" />
//               Medications
//             </label>
//             <span className="text-sm text-gray-500">{formData.medications.length} added</span>
//           </div>

//           <div className="space-y-3 mb-4">
//             {formData.medications.map((med, index) => (
//               <div key={index} className="flex items-center justify-between bg-blue-50 p-3 rounded-lg border border-blue-100">
//                 <div>
//                   <p className="font-medium text-gray-800">{med.name}</p>
//                   <p className="text-sm text-gray-600">
//                     {med.dosage} · {med.frequency}
//                   </p>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => removeMedication(index)}
//                   className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition"
//                   aria-label={`Remove ${med.name}`}
//                 >
//                   <FaTrash className="text-sm" />
//                 </button>
//               </div>
//             ))}

//             {formData.medications.length === 0 && (
//               <div className="text-center py-6 border-2 border-dashed border-gray-300 rounded-lg">
//                 <FaPills className="mx-auto text-gray-400 text-2xl mb-2" />
//                 <p className="text-gray-500">No medications added yet</p>
//               </div>
//             )}
//           </div>

//           <div className="bg-gray-50 p-4 rounded-lg">
//             <h3 className="font-medium text-gray-700 mb-3">Add New Medication</h3>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
//               <div>
//                 <label className="block text-sm text-gray-600 mb-1">Medication Name *</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={newMedication.name}
//                   onChange={handleMedicationChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//                   placeholder="e.g., Amoxicillin"
//                   required
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm text-gray-600 mb-1">Dosage *</label>
//                 <input
//                   type="text"
//                   name="dosage"
//                   value={newMedication.dosage}
//                   onChange={handleMedicationChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//                   placeholder="e.g., 500mg"
//                   required
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm text-gray-600 mb-1">Frequency *</label>
//                 <input
//                   type="text"
//                   name="frequency"
//                   value={newMedication.frequency}
//                   onChange={handleMedicationChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//                   placeholder="e.g., BID, QD"
//                   required
//                 />
//               </div>
//             </div>
//             <button
//               type="button"
//               onClick={addMedication}
//               className="flex items-center justify-center w-full bg-blue-100 hover:bg-blue-200 text-blue-700 font-medium py-2 px-4 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
//               disabled={!newMedication.name || !newMedication.dosage || !newMedication.frequency}
//             >
//               <FaPlus className="mr-2" /> Add Medication
//             </button>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {/* Treatment Duration */}
//           <div className="mb-6">
//             <label htmlFor="treatment_duration" className="block text-gray-700 font-medium mb-2">
//               Treatment Duration
//             </label>
//             <input
//               type="text"
//               id="treatment_duration"
//               name="treatment_duration"
//               value={formData.treatment_duration}
//               onChange={handleChange}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//               placeholder="e.g., 2 weeks, 1 month"
//             />
//           </div>

//           {/* Notes */}
//           <div className="mb-6">
//             <label htmlFor="notes" className="block text-gray-700 font-medium mb-2">
//               Additional Notes
//             </label>
//             <textarea
//               id="notes"
//               name="notes"
//               value={formData.notes}
//               onChange={handleChange}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[100px]"
//               placeholder="Any other relevant details or observations."
//             ></textarea>
//           </div>
//         </div>

//         {/* Status Messages */}
//         <div className="mt-8">
//           {error && (
//             <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-center">
//               <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//                 <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
//               </svg>
//               {error.message || error}
//             </div>
//           )}

//           {successMessage && (
//             <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4 flex items-center">
//               <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//                 <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//               </svg>
//               {successMessage}
//             </div>
//           )}

//           <div className="flex gap-4">
//             {onCancel && (
//               <button
//                 type="button"
//                 onClick={onCancel}
//                 className="flex-1 py-3 px-6 rounded-lg font-medium text-gray-700 bg-gray-200 hover:bg-gray-300 transition"
//                 disabled={isLoading}
//               >
//                 Cancel
//               </button>
//             )}
//             <button
//               type="submit"
//               className={`flex-1 py-3 px-6 rounded-lg font-medium text-white transition ${
//                 isLoading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
//               }`}
//               disabled={isLoading || !formData.patient_id || !formData.diagnosis || !formData.treatment}
//             >
//               {isLoading ? (
//                 <div className="flex items-center justify-center">
//                   <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                   </svg>
//                   {initialData.record_id ? 'Updating...' : 'Adding Medical Record...'}
//                 </div>
//               ) : (
//                 initialData.record_id ? 'Update Medical Record' : 'Add Medical Record'
//               )}
//             </button>
//           </div>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default AddRecordForm;



// import React, { useState, useEffect, useCallback } from 'react';
// import { FaPlus, FaTrash, FaCalendarAlt, FaPills, FaFileMedicalAlt, FaUserInjured, FaSearch } from 'react-icons/fa';
// import { useMedical } from '../../contexts/MedicalContext';

// const AddRecordForm = ({ onSubmit, isLoading, error, initialData = {}, successMessage, onCancel }) => {
//   const { doctorPatients, fetchDoctorPatients } = useMedical();
//   const [formData, setFormData] = useState({
//     patient_id: initialData.patient_id || '2',
//     record_date: initialData.record_date || new Date().toISOString().split('T')[0],
//     diagnosis: initialData.diagnosis || '',
//     treatment: initialData.treatment || '',
//     medications: initialData.medications || [],
//     notes: initialData.notes || '',
//     treatment_duration: initialData.treatment_duration || '',
//     follow_up_date: initialData.follow_up_date || '',
//   });

//   const [newMedication, setNewMedication] = useState({ name: '', dosage: '', frequency: '' });
//   const [searchTerm, setSearchTerm] = useState('');
//   const [showPatientDropdown, setShowPatientDropdown] = useState(false);
//   const [localLoading, setLocalLoading] = useState(false);
//   const [hasFetchedPatients, setHasFetchedPatients] = useState(false);

//   // Memoized function to load patients
//   const loadPatients = useCallback(async () => {
//     if (hasFetchedPatients || localLoading) return;
    
//     setLocalLoading(true);
//     try {
//       await fetchDoctorPatients();
//       setHasFetchedPatients(true);
//     } catch (err) {
//       console.error('Failed to fetch patients:', err);
//     } finally {
//       setLocalLoading(false);
//     }
//   }, [fetchDoctorPatients, hasFetchedPatients, localLoading]);

//   // Load patients only once when component mounts
//   useEffect(() => {
//     loadPatients();
//   }, [loadPatients]);

//   // Update form data when initialData changes
//   useEffect(() => {
//     if (initialData.record_id) {
//       setFormData({
//         patient_id: initialData.patient_id || '',
//         record_date: initialData.record_date || new Date().toISOString().split('T')[0],
//         diagnosis: initialData.diagnosis || '',
//         treatment: initialData.treatment || '',
//         medications: initialData.medications || [],
//         notes: initialData.notes || '',
//         treatment_duration: initialData.treatment_duration || '',
//         follow_up_date: initialData.follow_up_date || '',
//       });
      
//       // Set search term to the patient's name if editing
//       if (initialData.patient_id && doctorPatients?.length > 0) {
//         const patient = doctorPatients.find(p => p.patient_id === initialData.patient_id);
//         if (patient) {
//           setSearchTerm(patient.full_name || '');
//         }
//       }
//     }
//   }, [initialData, doctorPatients]);

//   // Filter patients based on search
//   const filteredPatients = doctorPatients?.filter(patient =>
//     patient.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     patient.mobile_number?.includes(searchTerm) ||
//     patient.village?.toLowerCase().includes(searchTerm.toLowerCase())
//   ) || [];

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleMedicationChange = (e) => {
//     const { name, value } = e.target;
//     setNewMedication((prev) => ({ ...prev, [name]: value }));
//   };

//   const addMedication = () => {
//     if (newMedication.name && newMedication.dosage && newMedication.frequency) {
//       setFormData((prev) => ({
//         ...prev,
//         medications: [...prev.medications, { ...newMedication }],
//       }));
//       setNewMedication({ name: '', dosage: '', frequency: '' });
//     }
//   };

//   const removeMedication = (index) => {
//     setFormData((prev) => ({
//       ...prev,
//       medications: prev.medications.filter((_, i) => i !== index),
//     }));
//   };

//   const handlePatientSelect = (patient) => {
//     setFormData(prev => ({ ...prev, patient_id: patient.patient_id }));
//     setSearchTerm(patient.full_name || '');
//     setShowPatientDropdown(false);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
    
//     // Validate required fields
//     if (!formData.patient_id) {
//       alert('Please select a patient');
//       return;
//     }
//     if (!formData.diagnosis || !formData.treatment) {
//       alert('Please fill in diagnosis and treatment');
//       return;
//     }

//     onSubmit(formData);

//   //   setFormData({
//   //   patient_id: '',
//   //   diagnosis: '',
//   //   treatment: '',
//   //   medications: '',
//   //   notes: '',
//   //   treatment_duration: '',
//   //   follow_up_date: ''
//   // });

//   };

//   const getSelectedPatientName = () => {
//     if (!formData.patient_id) return '';
//     const patient = doctorPatients?.find(p => p.patient_id === formData.patient_id);
//     return patient ? `${patient.full_name || 'Unknown'} (${patient.village || 'Unknown location'})` : '';
//   };

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (!event.target.closest('.patient-search-container')) {
//         setShowPatientDropdown(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   // Handle Enter key in medication form
//   const handleMedicationKeyPress = (e) => {
//     if (e.key === 'Enter') {
//       e.preventDefault();
//       addMedication();
//     }
//   };

//   return (
//     <div className="bg-white rounded-xl shadow-xl max-w-4xl mx-auto my-8 overflow-hidden">
//       <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white p-6">
//         <div className="flex items-center justify-between">
//           <div className="flex items-center">
//             <FaFileMedicalAlt className="text-3xl mr-3" />
//             <div>
//               <h2 className="text-2xl font-bold">
//                 {initialData.record_id ? 'Update Medical Record' : 'Add New Medical Record'}
//               </h2>
//               <p className="text-blue-100 mt-1">
//                 {initialData.record_id ? 'Update existing medical record' : 'Create a new medical record for the patient'}
//               </p>
//             </div>
//           </div>
//           {onCancel && (
//             <button
//               onClick={onCancel}
//               className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition"
//             >
//               Cancel
//             </button>
//           )}
//         </div>
//       </div>

//       <form onSubmit={handleSubmit} className="p-6">
//         {/* Patient Selection */}
//         <div className="mb-6 patient-search-container">
//           <label htmlFor="patient_search" className="block text-gray-700 font-medium mb-2 flex items-center">
//             <FaUserInjured className="mr-2 text-blue-600" />
//             Select Patient *
//           </label>
//           <div className="relative">
//             <input
//               type="text"
//               id="patient_search"
//               value={searchTerm}
//               onChange={(e) => {
//                 setSearchTerm(e.target.value);
//                 setShowPatientDropdown(true);
//               }}
//               onFocus={() => setShowPatientDropdown(true)}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//               placeholder="Search patients by name, mobile, or village..."
//               required
//               disabled={localLoading}
//             />
//             <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
//               {localLoading ? (
//                 <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
//               ) : (
//                 <FaSearch />
//               )}
//             </div>
            
//             {/* Patient Dropdown */}
//             {showPatientDropdown && filteredPatients.length > 0 && (
//               <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
//                 {filteredPatients.map((patient) => (
//                   <div
//                     key={patient.patient_id}
//                     onClick={() => handlePatientSelect(patient)}
//                     className="px-4 py-3 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors"
//                   >
//                     <div className="font-medium text-gray-800">{patient.full_name || 'Unknown Patient'}</div>
//                     <div className="text-sm text-gray-600">
//                       {patient.mobile_number || 'No phone'} • {patient.village || 'Unknown location'}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
          
//           {/* Selected Patient Display */}
//           {formData.patient_id && (
//             <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded-lg">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <span className="font-medium text-green-800">Selected: </span>
//                   <span className="text-green-700">{getSelectedPatientName()}</span>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setFormData(prev => ({ ...prev, patient_id: '' }));
//                     setSearchTerm('');
//                   }}
//                   className="text-red-500 hover:text-red-700 text-sm font-medium"
//                 >
//                   Change
//                 </button>
//               </div>
//             </div>
//           )}

//           {doctorPatients?.length === 0 && !localLoading && hasFetchedPatients && (
//             <div className="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
//               <p className="text-yellow-700 text-sm">
//                 No patients found. You need to have treated patients to add medical records.
//               </p>
//             </div>
//           )}

//           {localLoading && (
//             <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
//               <p className="text-blue-700 text-sm flex items-center">
//                 <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-blue-500 mr-2"></div>
//                 Loading patients...
//               </p>
//             </div>
//           )}
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {/* Record Date */}
//           <div className="mb-6">
//             <label htmlFor="record_date" className="block text-gray-700 font-medium mb-2 flex items-center">
//               <FaCalendarAlt className="mr-2 text-blue-600" />
//               Record Date *
//             </label>
//             <div className="relative">
//               <input
//                 type="date"
//                 id="record_date"
//                 name="record_date"
//                 value={formData.record_date}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//                 required
//                 max={new Date().toISOString().split('T')[0]}
//               />
//               <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
//                 <FaCalendarAlt />
//               </div>
//             </div>
//           </div>

//           {/* Follow-up Date */}
//           <div className="mb-6">
//             <label htmlFor="follow_up_date" className="block text-gray-700 font-medium mb-2 flex items-center">
//               <FaCalendarAlt className="mr-2 text-blue-600" />
//               Follow-up Date
//             </label>
//             <div className="relative">
//               <input
//                 type="date"
//                 id="follow_up_date"
//                 name="follow_up_date"
//                 value={formData.follow_up_date}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//                 min={formData.record_date}
//               />
//               <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
//                 <FaCalendarAlt />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Diagnosis */}
//         <div className="mb-6">
//           <label htmlFor="diagnosis" className="block text-gray-700 font-medium mb-2">
//             Diagnosis *
//           </label>
//           <textarea
//             id="diagnosis"
//             name="diagnosis"
//             value={formData.diagnosis}
//             onChange={handleChange}
//             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[120px]"
//             placeholder="e.g., Acute Bronchitis, Hypertension, Diabetes Type 2..."
//             required
//           ></textarea>
//         </div>

//         {/* Treatment */}
//         <div className="mb-6">
//           <label htmlFor="treatment" className="block text-gray-700 font-medium mb-2">
//             Treatment Plan *
//           </label>
//           <textarea
//             id="treatment"
//             name="treatment"
//             value={formData.treatment}
//             onChange={handleChange}
//             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[120px]"
//             placeholder="e.g., Rest, fluids, antibiotics course. Monitor blood pressure regularly..."
//             required
//           ></textarea>
//         </div>

//         {/* Medications */}
//         <div className="mb-6">
//           <div className="flex items-center justify-between mb-4">
//             <label className="block text-gray-700 font-medium flex items-center">
//               <FaPills className="mr-2 text-blue-600" />
//               Medications
//             </label>
//             <span className="text-sm text-gray-500">{formData.medications.length} added</span>
//           </div>

//           <div className="space-y-3 mb-4">
//             {formData.medications.map((med, index) => (
//               <div key={index} className="flex items-center justify-between bg-blue-50 p-3 rounded-lg border border-blue-100">
//                 <div>
//                   <p className="font-medium text-gray-800">{med.name}</p>
//                   <p className="text-sm text-gray-600">
//                     {med.dosage} · {med.frequency}
//                   </p>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => removeMedication(index)}
//                   className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition"
//                   aria-label={`Remove ${med.name}`}
//                 >
//                   <FaTrash className="text-sm" />
//                 </button>
//               </div>
//             ))}

//             {formData.medications.length === 0 && (
//               <div className="text-center py-6 border-2 border-dashed border-gray-300 rounded-lg">
//                 <FaPills className="mx-auto text-gray-400 text-2xl mb-2" />
//                 <p className="text-gray-500">No medications added yet</p>
//               </div>
//             )}
//           </div>

//           <div className="bg-gray-50 p-4 rounded-lg">
//             <h3 className="font-medium text-gray-700 mb-3">Add New Medication</h3>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
//               <div>
//                 <label className="block text-sm text-gray-600 mb-1">Medication Name *</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={newMedication.name}
//                   onChange={handleMedicationChange}
//                   onKeyPress={handleMedicationKeyPress}
//                   className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//                   placeholder="e.g., Amoxicillin"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm text-gray-600 mb-1">Dosage *</label>
//                 <input
//                   type="text"
//                   name="dosage"
//                   value={newMedication.dosage}
//                   onChange={handleMedicationChange}
//                   onKeyPress={handleMedicationKeyPress}
//                   className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//                   placeholder="e.g., 500mg"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm text-gray-600 mb-1">Frequency *</label>
//                 <input
//                   type="text"
//                   name="frequency"
//                   value={newMedication.frequency}
//                   onChange={handleMedicationChange}
//                   onKeyPress={handleMedicationKeyPress}
//                   className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//                   placeholder="e.g., BID, QD"
//                 />
//               </div>
//             </div>
//             <button
//               type="button"
//               onClick={addMedication}
//               className="flex items-center justify-center w-full bg-blue-100 hover:bg-blue-200 text-blue-700 font-medium py-2 px-4 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
//               disabled={!newMedication.name || !newMedication.dosage || !newMedication.frequency}
//             >
//               <FaPlus className="mr-2" /> Add Medication
//             </button>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {/* Treatment Duration */}
//           <div className="mb-6">
//             <label htmlFor="treatment_duration" className="block text-gray-700 font-medium mb-2">
//               Treatment Duration
//             </label>
//             <input
//               type="text"
//               id="treatment_duration"
//               name="treatment_duration"
//               value={formData.treatment_duration}
//               onChange={handleChange}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
//               placeholder="e.g., 2 weeks, 1 month"
//             />
//           </div>

//           {/* Notes */}
//           <div className="mb-6">
//             <label htmlFor="notes" className="block text-gray-700 font-medium mb-2">
//               Additional Notes
//             </label>
//             <textarea
//               id="notes"
//               name="notes"
//               value={formData.notes}
//               onChange={handleChange}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[100px]"
//               placeholder="Any other relevant details or observations."
//             ></textarea>
//           </div>
//         </div>

//         {/* Status Messages */}
//         <div className="mt-8">
//           {error && (
//             <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-center">
//               <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//                 <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
//               </svg>
//               {error.message || error}
//             </div>
//           )}

//           {successMessage && (
//             <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4 flex items-center">
//               <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//                 <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//               </svg>
//               {successMessage}
//             </div>
//           )}

//           <div className="flex gap-4">
//             {onCancel && (
//               <button
//                 type="button"
//                 onClick={onCancel}
//                 className="flex-1 py-3 px-6 rounded-lg font-medium text-gray-700 bg-gray-200 hover:bg-gray-300 transition"
//                 disabled={isLoading}
//               >
//                 Cancel
//               </button>
//             )}
//             <button
//               type="submit"
//               className={`flex-1 py-3 px-6 rounded-lg font-medium text-white transition ${
//                 isLoading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
//               }`}
//               disabled={isLoading || !formData.patient_id || !formData.diagnosis || !formData.treatment}
//             >
//               {isLoading ? (
//                 <div className="flex items-center justify-center">
//                   <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                   </svg>
//                   {initialData.record_id ? 'Updating...' : 'Adding Medical Record...'}
//                 </div>
//               ) : (
//                 initialData.record_id ? 'Update Medical Record' : 'Add Medical Record'
//               )}
//             </button>
//           </div>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default AddRecordForm;



import React, { useState, useEffect, useCallback } from 'react';
import { FaPlus, FaTrash, FaCalendarAlt, FaPills, FaFileMedicalAlt, FaUserInjured, FaSearch } from 'react-icons/fa';
import { useMedical } from '../../contexts/MedicalContext';

const AddRecordForm = ({ onSubmit, isLoading, error, initialData = {}, successMessage, onCancel }) => {
  const { doctorPatients, fetchDoctorPatients } = useMedical();
  const [formData, setFormData] = useState({
    patient_id: initialData.patient_id || '',
    record_date: initialData.record_date || new Date().toISOString().split('T')[0],
    diagnosis: initialData.diagnosis || '',
    treatment: initialData.treatment || '',
    medications: initialData.medications || [],
    notes: initialData.notes || '',
    treatment_duration: initialData.treatment_duration || '',
    follow_up_date: initialData.follow_up_date || '',
  });

  const [newMedication, setNewMedication] = useState({ name: '', dosage: '', frequency: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [showPatientDropdown, setShowPatientDropdown] = useState(false);
  const [localLoading, setLocalLoading] = useState(false);
  const [hasFetchedPatients, setHasFetchedPatients] = useState(false);
  const [localSuccessMessage, setLocalSuccessMessage] = useState('');

  // Memoized function to load patients
  const loadPatients = useCallback(async () => {
    if (hasFetchedPatients || localLoading) return;
    
    setLocalLoading(true);
    try {
      await fetchDoctorPatients();
      setHasFetchedPatients(true);
    } catch (err) {
      console.error('Failed to fetch patients:', err);
    } finally {
      setLocalLoading(false);
    }
  }, [fetchDoctorPatients, hasFetchedPatients, localLoading]);

  // Load patients only once when component mounts
  useEffect(() => {
    loadPatients();
  }, [loadPatients]);

  // Update form data when initialData changes
  useEffect(() => {
    if (initialData.record_id) {
      setFormData({
        patient_id: initialData.patient_id || '',
        record_date: initialData.record_date || new Date().toISOString().split('T')[0],
        diagnosis: initialData.diagnosis || '',
        treatment: initialData.treatment || '',
        medications: initialData.medications || [],
        notes: initialData.notes || '',
        treatment_duration: initialData.treatment_duration || '',
        follow_up_date: initialData.follow_up_date || '',
      });
      
      // Set search term to the patient's name if editing
      if (initialData.patient_id && doctorPatients?.length > 0) {
        const patient = doctorPatients.find(p => p.patient_id === initialData.patient_id);
        if (patient) {
          setSearchTerm(patient.full_name || '');
        }
      }
    }
  }, [initialData, doctorPatients]);

  // Show success message when prop changes
  useEffect(() => {
    if (successMessage) {
      setLocalSuccessMessage(successMessage);
      // Auto-hide success message after 5 seconds
      const timer = setTimeout(() => {
        setLocalSuccessMessage('');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  // Reset form when success message is shown and not in edit mode
  useEffect(() => {
    if (localSuccessMessage && !initialData.record_id) {
      // Reset form after successful submission (only for new records, not edits)
      setFormData({
        patient_id: '2',
        record_date: new Date().toISOString().split('T')[0],
        diagnosis: '',
        treatment: '',
        medications: [],
        notes: '',
        treatment_duration: '',
        follow_up_date: '',
      });
      setSearchTerm('');
      setNewMedication({ name: '', dosage: '', frequency: '' });
    }
  }, [localSuccessMessage, initialData.record_id]);

  // Filter patients based on search
  const filteredPatients = doctorPatients?.filter(patient =>
    patient.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.mobile_number?.includes(searchTerm) ||
    patient.village?.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleMedicationChange = (e) => {
    const { name, value } = e.target;
    setNewMedication((prev) => ({ ...prev, [name]: value }));
  };

  const addMedication = () => {
    if (newMedication.name && newMedication.dosage && newMedication.frequency) {
      setFormData((prev) => ({
        ...prev,
        medications: [...prev.medications, { ...newMedication }],
      }));
      setNewMedication({ name: '', dosage: '', frequency: '' });
    }
  };

  const removeMedication = (index) => {
    setFormData((prev) => ({
      ...prev,
      medications: prev.medications.filter((_, i) => i !== index),
    }));
  };

  const handlePatientSelect = (patient) => {
    setFormData(prev => ({ ...prev, patient_id: patient.patient_id }));
    setSearchTerm(patient.full_name || '');
    setShowPatientDropdown(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.patient_id) {
      alert('Please select a patient');
      return;
    }
    if (!formData.diagnosis || !formData.treatment) {
      alert('Please fill in diagnosis and treatment');
      return;
    }

    // Clear any previous success message
    setLocalSuccessMessage('');
    
    // Call the parent onSubmit function
    await onSubmit(formData);
    
    // Note: Form reset is now handled in the useEffect when successMessage changes
    // This ensures the form only resets after successful submission
  };

  const getSelectedPatientName = () => {
    if (!formData.patient_id) return '';
    const patient = doctorPatients?.find(p => p.patient_id === formData.patient_id);
    return patient ? `${patient.full_name || 'Unknown'} (${patient.village || 'Unknown location'})` : '';
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.patient-search-container')) {
        setShowPatientDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Handle Enter key in medication form
  const handleMedicationKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addMedication();
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-xl max-w-4xl mx-auto my-8 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <FaFileMedicalAlt className="text-3xl mr-3" />
            <div>
              <h2 className="text-2xl font-bold">
                {initialData.record_id ? 'Update Medical Record' : 'Add New Medical Record'}
              </h2>
              <p className="text-blue-100 mt-1">
                {initialData.record_id ? 'Update existing medical record' : 'Create a new medical record for the patient'}
              </p>
            </div>
          </div>
          {onCancel && (
            <button
              onClick={onCancel}
              className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition"
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6">
        {/* Patient Selection */}
        <div className="mb-6 patient-search-container">
          <label htmlFor="patient_search" className="block text-gray-700 font-medium mb-2 flex items-center">
            <FaUserInjured className="mr-2 text-blue-600" />
            Select Patient *
          </label>
          <div className="relative">
            <input
              type="text"
              id="patient_search"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setShowPatientDropdown(true);
              }}
              onFocus={() => setShowPatientDropdown(true)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="Search patients by name, mobile, or village..."
              required
              disabled={localLoading}
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
              {localLoading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
              ) : (
                <FaSearch />
              )}
            </div>
            
            {/* Patient Dropdown */}
            {showPatientDropdown && filteredPatients.length > 0 && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                {filteredPatients.map((patient) => (
                  <div
                    key={patient.patient_id}
                    onClick={() => handlePatientSelect(patient)}
                    className="px-4 py-3 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors"
                  >
                    <div className="font-medium text-gray-800">{patient.full_name || 'Unknown Patient'}</div>
                    <div className="text-sm text-gray-600">
                      {patient.mobile_number || 'No phone'} • {patient.village || 'Unknown location'}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {/* Selected Patient Display */}
          {formData.patient_id && (
            <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-medium text-green-800">Selected: </span>
                  <span className="text-green-700">{getSelectedPatientName()}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setFormData(prev => ({ ...prev, patient_id: '' }));
                    setSearchTerm('');
                  }}
                  className="text-red-500 hover:text-red-700 text-sm font-medium"
                >
                  Change
                </button>
              </div>
            </div>
          )}

          {doctorPatients?.length === 0 && !localLoading && hasFetchedPatients && (
            <div className="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-yellow-700 text-sm">
                No patients found. You need to have treated patients to add medical records.
              </p>
            </div>
          )}

          {localLoading && (
            <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-blue-700 text-sm flex items-center">
                <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-blue-500 mr-2"></div>
                Loading patients...
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Record Date */}
          <div className="mb-6">
            <label htmlFor="record_date" className="block text-gray-700 font-medium mb-2 flex items-center">
              <FaCalendarAlt className="mr-2 text-blue-600" />
              Record Date *
            </label>
            <div className="relative">
              <input
                type="date"
                id="record_date"
                name="record_date"
                value={formData.record_date}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                required
                max={new Date().toISOString().split('T')[0]}
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
                <FaCalendarAlt />
              </div>
            </div>
          </div>

          {/* Follow-up Date */}
          <div className="mb-6">
            <label htmlFor="follow_up_date" className="block text-gray-700 font-medium mb-2 flex items-center">
              <FaCalendarAlt className="mr-2 text-blue-600" />
              Follow-up Date
            </label>
            <div className="relative">
              <input
                type="date"
                id="follow_up_date"
                name="follow_up_date"
                value={formData.follow_up_date}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                min={formData.record_date}
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-500">
                <FaCalendarAlt />
              </div>
            </div>
          </div>
        </div>

        {/* Diagnosis */}
        <div className="mb-6">
          <label htmlFor="diagnosis" className="block text-gray-700 font-medium mb-2">
            Diagnosis *
          </label>
          <textarea
            id="diagnosis"
            name="diagnosis"
            value={formData.diagnosis}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[120px]"
            placeholder="e.g., Acute Bronchitis, Hypertension, Diabetes Type 2..."
            required
          ></textarea>
        </div>

        {/* Treatment */}
        <div className="mb-6">
          <label htmlFor="treatment" className="block text-gray-700 font-medium mb-2">
            Treatment Plan *
          </label>
          <textarea
            id="treatment"
            name="treatment"
            value={formData.treatment}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[120px]"
            placeholder="e.g., Rest, fluids, antibiotics course. Monitor blood pressure regularly..."
            required
          ></textarea>
        </div>

        {/* Medications */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <label className="block text-gray-700 font-medium flex items-center">
              <FaPills className="mr-2 text-blue-600" />
              Medications
            </label>
            <span className="text-sm text-gray-500">{formData.medications.length} added</span>
          </div>

          <div className="space-y-3 mb-4">
            {formData.medications.map((med, index) => (
              <div key={index} className="flex items-center justify-between bg-blue-50 p-3 rounded-lg border border-blue-100">
                <div>
                  <p className="font-medium text-gray-800">{med.name}</p>
                  <p className="text-sm text-gray-600">
                    {med.dosage} · {med.frequency}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeMedication(index)}
                  className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition"
                  aria-label={`Remove ${med.name}`}
                >
                  <FaTrash className="text-sm" />
                </button>
              </div>
            ))}

            {formData.medications.length === 0 && (
              <div className="text-center py-6 border-2 border-dashed border-gray-300 rounded-lg">
                <FaPills className="mx-auto text-gray-400 text-2xl mb-2" />
                <p className="text-gray-500">No medications added yet</p>
              </div>
            )}
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-medium text-gray-700 mb-3">Add New Medication</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Medication Name *</label>
                <input
                  type="text"
                  name="name"
                  value={newMedication.name}
                  onChange={handleMedicationChange}
                  onKeyPress={handleMedicationKeyPress}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  placeholder="e.g., Amoxicillin"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Dosage *</label>
                <input
                  type="text"
                  name="dosage"
                  value={newMedication.dosage}
                  onChange={handleMedicationChange}
                  onKeyPress={handleMedicationKeyPress}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  placeholder="e.g., 500mg"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Frequency *</label>
                <input
                  type="text"
                  name="frequency"
                  value={newMedication.frequency}
                  onChange={handleMedicationChange}
                  onKeyPress={handleMedicationKeyPress}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  placeholder="e.g., BID, QD"
                />
              </div>
            </div>
            <button
              type="button"
              onClick={addMedication}
              className="flex items-center justify-center w-full bg-blue-100 hover:bg-blue-200 text-blue-700 font-medium py-2 px-4 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!newMedication.name || !newMedication.dosage || !newMedication.frequency}
            >
              <FaPlus className="mr-2" /> Add Medication
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Treatment Duration */}
          <div className="mb-6">
            <label htmlFor="treatment_duration" className="block text-gray-700 font-medium mb-2">
              Treatment Duration
            </label>
            <input
              type="text"
              id="treatment_duration"
              name="treatment_duration"
              value={formData.treatment_duration}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              placeholder="e.g., 2 weeks, 1 month"
            />
          </div>

          {/* Notes */}
          <div className="mb-6">
            <label htmlFor="notes" className="block text-gray-700 font-medium mb-2">
              Additional Notes
            </label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y min-h-[100px]"
              placeholder="Any other relevant details or observations."
            ></textarea>
          </div>
        </div>

        {/* Status Messages */}
        <div className="mt-8">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error.message || error}
            </div>
          )}

          {localSuccessMessage && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4 flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              {localSuccessMessage}
            </div>
          )}

          <div className="flex gap-4">
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 py-3 px-6 rounded-lg font-medium text-gray-700 bg-gray-200 hover:bg-gray-300 transition"
                disabled={isLoading}
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              className={`flex-1 py-3 px-6 rounded-lg font-medium text-white transition ${
                isLoading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
              }`}
              disabled={isLoading || !formData.patient_id || !formData.diagnosis || !formData.treatment}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {initialData.record_id ? 'Updating...' : 'Adding Medical Record...'}
                </div>
              ) : (
                initialData.record_id ? 'Update Medical Record' : 'Add Medical Record'
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddRecordForm;