// import { createContext, useState, useContext } from 'react';
// import { medicalRecordsApi } from '../api';

// const MedicalContext = createContext();

// export function MedicalProvider({ children }) {
//   const [medicalHistory, setMedicalHistory] = useState([]);
//   const [currentRecord, setCurrentRecord] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const fetchMedicalHistory = async (patientId) => {
//     try {
//       setLoading(true);
//       const response = await medicalRecordsApi.getPatientRecords(patientId);
//       setMedicalHistory(response.data);
//       setError(null);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const addRecord = async (recordData) => {
//     try {
//       const response = await medicalRecordsApi.create(recordData);
//       setMedicalHistory(prev => [response.data, ...prev]);
//       return response.data;
//     } catch (err) {
//       throw err;
//     }
//   };

//   const getRecordByQR = async (qrData) => {
//     try {
//       setLoading(true);
//       const response = await medicalRecordsApi.getByQR(qrData);
//       setCurrentRecord(response.data);
//       return response.data;
//     } catch (err) {
//       throw err;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const value = {
//     medicalHistory,
//     currentRecord,
//     loading,
//     error,
//     fetchMedicalHistory,
//     addRecord,
//     getRecordByQR
//   };

//   return (
//     <MedicalContext.Provider value={value}>
//       {children}
//     </MedicalContext.Provider>
//   );
// }

// export const useMedical = () => useContext(MedicalContext);



// import { createContext, useState, useContext, useEffect } from 'react';
// import { useCallback } from 'react';
// // import { medicalRecordsApi } from '../api';
// import { medicalRecordsApi } from '../api/medicalRecords';

// const MedicalContext = createContext();

// export function MedicalProvider({ children }) {
//   const [medicalHistory, setMedicalHistory] = useState([]);
//   const [currentRecord, setCurrentRecord] = useState(null);
//   const [doctorPatients, setDoctorPatients] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // Fetch patients for the current doctor
//   // const fetchDoctorPatients = async () => {
//   //   try {
//   //     setLoading(true);
//   //     const response = await medicalRecordsApi.getDoctorPatients();
//   //     setDoctorPatients(response.data.patients || []);
//   //     setError(null);
//   //   } catch (err) {
//   //     setError(err.message);
//   //     setDoctorPatients([]);
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };

//   // In your MedicalContext.js
// const fetchDoctorPatients = useCallback(async () => {
//   try {
//     setLoading(true);
//     const response = await medicalRecordsApi.getDoctorPatients();
//     setDoctorPatients(response.data.patients || []);
//     setError(null);
//   } catch (err) {
//     setError(err.message);
//     setDoctorPatients([]);
//   } finally {
//     setLoading(false);
//   }
// }, []); // Empty dependency array since it doesn't depend on any state

//   // Fetch medical history for a specific patient
//   const fetchMedicalHistory = async (patientId) => {
//     try {
//       setLoading(true);
//       const response = await medicalRecordsApi.getPatientRecords(patientId);
//       setMedicalHistory(response.data.records || []);
//       setError(null);
//     } catch (err) {
//       setError(err.message);
//       setMedicalHistory([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const addRecord = async (recordData) => {
//     try {
//       const response = await medicalRecordsApi.create(recordData);
//       const newRecord = response.data.record;
//       setMedicalHistory(prev => [newRecord, ...prev]);
//       return response.data;
//     } catch (err) {
//       throw err;
//     }
//   };

//   const updateRecord = async (recordId, recordData) => {
//     try {
//       const response = await medicalRecordsApi.update(recordId, recordData);
//       const updatedRecord = response.data.record;
//       setMedicalHistory(prev => 
//         prev.map(record => record.record_id === recordId ? updatedRecord : record)
//       );
//       return response.data;
//     } catch (err) {
//       throw err;
//     }
//   };

//   const deleteRecord = async (recordId) => {
//     try {
//       await medicalRecordsApi.delete(recordId);
//       setMedicalHistory(prev => prev.filter(record => record.record_id !== recordId));
//       return { success: true };
//     } catch (err) {
//       throw err;
//     }
//   };

//   const value = {
//     medicalHistory,
//     currentRecord,
//     doctorPatients,
//     loading,
//     error,
//     fetchDoctorPatients,
//     fetchMedicalHistory,
//     addRecord,
//     updateRecord,
//     deleteRecord
//   };

//   return (
//     <MedicalContext.Provider value={value}>
//       {children}
//     </MedicalContext.Provider>
//   );
// }

// export const useMedical = () => useContext(MedicalContext);










import React, { createContext, useState, useContext, useCallback } from 'react';
import { medicalRecordsApi } from '../api/medicalRecords';

const MedicalContext = createContext();

export function MedicalProvider({ children }) {
  const [medicalHistory, setMedicalHistory] = useState([]);
  const [currentRecord, setCurrentRecord] = useState(null);
  const [doctorPatients, setDoctorPatients] = useState([]);
  const [currentPatient, setCurrentPatient] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch patients for the current doctor
  const fetchDoctorPatients = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await medicalRecordsApi.getDoctorPatients();
      setDoctorPatients(response.patients || []);
    } catch (err) {
      setError(err.message || 'Failed to fetch patients');
      setDoctorPatients([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch patient details with medical history
  const fetchPatientDetails = useCallback(async (patientId) => {
    try {
      setLoading(true);
      setError(null);
      const response = await medicalRecordsApi.getPatientDetails(patientId);
      setCurrentPatient(response.patient);
      setMedicalHistory(response.medicalRecords || []);
      return response;
    } catch (err) {
      setError(err.message || 'Failed to fetch patient details');
      setCurrentPatient(null);
      setMedicalHistory([]);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch medical history for a specific patient
  const fetchMedicalHistory = async (patientId) => {
    try {
      setLoading(true);
      const response = await medicalRecordsApi.getPatientRecords(patientId);
      setMedicalHistory(response.records || []);
      setError(null);
    } catch (err) {
      setError(err.message);
      setMedicalHistory([]);
    } finally {
      setLoading(false);
    }
  };

  const addRecord = async (recordData) => {
    try {
      const response = await medicalRecordsApi.create(recordData);
      const newRecord = response.record;
      setMedicalHistory(prev => [newRecord, ...prev]);
      return response;
    } catch (err) {
      throw err;
    }
  };

  const updateRecord = async (recordId, recordData) => {
    try {
      const response = await medicalRecordsApi.update(recordId, recordData);
      const updatedRecord = response.record;
      setMedicalHistory(prev => 
        prev.map(record => record.record_id === recordId ? updatedRecord : record)
      );
      return response;
    } catch (err) {
      throw err;
    }
  };

  const deleteRecord = async (recordId) => {
    try {
      await medicalRecordsApi.delete(recordId);
      setMedicalHistory(prev => prev.filter(record => record.record_id !== recordId));
      return { success: true };
    } catch (err) {
      throw err;
    }
  };

  const clearCurrentPatient = () => {
    setCurrentPatient(null);
    setMedicalHistory([]);
  };

  const value = {
    medicalHistory,
    currentRecord,
    doctorPatients,
    currentPatient,
    loading,
    error,
    fetchDoctorPatients,
    fetchMedicalHistory,
    fetchPatientDetails,
    addRecord,
    updateRecord,
    deleteRecord,
    clearCurrentPatient
  };

  return (
    <MedicalContext.Provider value={value}>
      {children}
    </MedicalContext.Provider>
  );
}

export const useMedical = () => {
  const context = useContext(MedicalContext);
  if (!context) {
    throw new Error('useMedical must be used within a MedicalProvider');
  }
  return context;
};