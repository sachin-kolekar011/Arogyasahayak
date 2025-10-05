// // import API from './index';

// // export const getMedicalRecords = async (patientId) => {
// //   try {
// //     const response = await API.get(`/medical-records/${patientId}`);
// //     return response.data;
// //   } catch (error) {
// //     throw error.response.data;
// //   }
// // };

// // export const addMedicalRecord = async (recordData) => {
// //   try {
// //     const response = await API.post('/medical-records', recordData);
// //     return response.data;
// //   } catch (error) {
// //     throw error.response.data;
// //   }
// // };

// // export const updateMedicalRecord = async (recordId, recordData) => {
// //   try {
// //     const response = await API.put(`/medical-records/${recordId}`, recordData);
// //     return response.data;
// //   } catch (error) {
// //     throw error.response.data;
// //   }
// // };










// import API from './index';

// export const medicalRecordsApi = {
//   // Get patients for the current doctor
//   getDoctorPatients: async () => {
//     try {
//       const response = await API.get('/medical-records/patients');
//       return response.data;
//     } catch (error) {
//       throw error.response?.data || { message: 'Failed to fetch patients' };
//     }
//   },

//   // Get all medical records for a patient
//   getPatientRecords: async (patientId) => {
//     try {
//       const response = await API.get(`/medical-records/patient/${patientId}`);
//       return response.data;
//     } catch (error) {
//       throw error.response?.data || { message: 'Failed to fetch medical records' };
//     }
//   },

//   // Create a new medical record
//   create: async (recordData) => {
//     try {
//       const response = await API.post('/medical-records', recordData);
//       return response.data;
//     } catch (error) {
//       throw error.response?.data || { message: 'Failed to create medical record' };
//     }
//   },

//   // Update a medical record
//   update: async (recordId, recordData) => {
//     try {
//       const response = await API.put(`/medical-records/${recordId}`, recordData);
//       return response.data;
//     } catch (error) {
//       throw error.response?.data || { message: 'Failed to update medical record' };
//     }
//   },

//   // Delete a medical record
//   delete: async (recordId) => {
//     try {
//       const response = await API.delete(`/medical-records/${recordId}`);
//       return response.data;
//     } catch (error) {
//       throw error.response?.data || { message: 'Failed to delete medical record' };
//     }
//   },

//   // Get a single medical record
//   getById: async (recordId) => {
//     try {
//       const response = await API.get(`/medical-records/${recordId}`);
//       return response.data;
//     } catch (error) {
//       throw error.response?.data || { message: 'Failed to fetch medical record' };
//     }
//   }
// };




import API from './index';

export const medicalRecordsApi = {
  // Get patients for the current doctor
  getDoctorPatients: async () => {
    try {
      const response = await API.get('/medical-records/patients');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch patients' };
    }
  },

  // Get patient details with medical history
  getPatientDetails: async (patientId) => {
    try {
      const response = await API.get(`/medical-records/patient-details/${patientId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch patient details' };
    }
  },

  // Get all medical records for a patient
  getPatientRecords: async (patientId) => {
    try {
      const response = await API.get(`/medical-records/patient/${patientId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch medical records' };
    }
  },

  // Create a new medical record
  create: async (recordData) => {
    try {
      const response = await API.post('/medical-records', recordData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to create medical record' };
    }
  },

  // Update a medical record
  update: async (recordId, recordData) => {
    try {
      const response = await API.put(`/medical-records/${recordId}`, recordData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to update medical record' };
    }
  },

  // Delete a medical record
  delete: async (recordId) => {
    try {
      const response = await API.delete(`/medical-records/${recordId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to delete medical record' };
    }
  },

  // Get a single medical record
  getById: async (recordId) => {
    try {
      const response = await API.get(`/medical-records/${recordId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch medical record' };
    }
  }
};