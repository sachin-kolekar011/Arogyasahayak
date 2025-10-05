// // Backend/controllers/medicalRecordController.js
// const medicalRecordModel = require('../models/medicalRecordModel');
// const notificationController = require('./notificationController');

// // Create a new medical record
// const createRecord = async (req, res) => {
//   const {
//     patientId,
//     recordDate,
//     diagnosis,
//     treatment,
//     medications,
//     notes,
//     treatmentDuration,
//     followUpDate
//   } = req.body;

//   try {
//     // Use temporary doctor ID
//     const doctorId = "temp-doctor-id";
    
//     // Create the record
//     const recordId = await medicalRecordModel.create({
//       patientId,
//       doctorId,
//       recordDate,
//       diagnosis,
//       treatment,
//       medications,
//       notes,
//       treatmentDuration,
//       followUpDate
//     });

//     // Get the created record
//     const newRecord = await medicalRecordModel.findById(recordId);
    
//     res.status(201).json({
//       success: true,
//       message: 'Medical record created successfully',
//       record: newRecord
//     });
//   } catch (error) {
//     console.error('Error creating medical record:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to create medical record',
//       error: error.message
//     });
//   }
// };

// // Get all medical records for a patient
// const getPatientRecords = async (req, res) => {
//   const { patientId } = req.params;

//   try {
//     const records = await medicalRecordModel.findByPatientId(patientId);
    
//     res.status(200).json({
//       success: true,
//       records
//     });
//   } catch (error) {
//     console.error('Error fetching medical records:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to fetch medical records',
//       error: error.message
//     });
//   }
// };

// // Get a single medical record
// const getRecordById = async (req, res) => {
//   const { recordId } = req.params;

//   try {
//     const record = await medicalRecordModel.findById(recordId);
    
//     if (!record) {
//       return res.status(404).json({
//         success: false,
//         message: 'Medical record not found'
//       });
//     }
    
//     res.status(200).json({
//       success: true,
//       record
//     });
//   } catch (error) {
//     console.error('Error fetching medical record:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to fetch medical record',
//       error: error.message
//     });
//   }
// };

// // Update a medical record
// const updateRecord = async (req, res) => {
//   const { recordId } = req.params;
//   const {
//     recordDate,
//     diagnosis,
//     treatment,
//     medications,
//     notes,
//     treatmentDuration,
//     followUpDate
//   } = req.body;

//   try {
//     // Update the record
//     await medicalRecordModel.update(recordId, {
//       recordDate,
//       diagnosis,
//       treatment,
//       medications,
//       notes,
//       treatmentDuration,
//       followUpDate
//     });

//     // Get the updated record
//     const updatedRecord = await medicalRecordModel.findById(recordId);
    
//     res.status(200).json({
//       success: true,
//       message: 'Medical record updated successfully',
//       record: updatedRecord
//     });
//   } catch (error) {
//     console.error('Error updating medical record:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to update medical record',
//       error: error.message
//     });
//   }
// };

// // Delete a medical record
// const deleteRecord = async (req, res) => {
//   const { recordId } = req.params;

//   try {
//     await medicalRecordModel.delete(recordId);
    
//     res.status(200).json({
//       success: true,
//       message: 'Medical record deleted successfully'
//     });
//   } catch (error) {
//     console.error('Error deleting medical record:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to delete medical record',
//       error: error.message
//     });
//   }
// };

// module.exports = {
//   createRecord,
//   getPatientRecords,
//   getRecordById,
//   updateRecord,
//   deleteRecord
// };




// const MedicalRecordModel = require('../models/medicalRecordModel');
// const DoctorModel = require('../models/doctorModel');

// // Create a new medical record
// const createRecord = async (req, res) => {
//   try {
//     const {
//       patient_id,
//       record_date,
//       diagnosis,
//       treatment,
//       medications,
//       notes,
//       treatment_duration,
//       follow_up_date
//     } = req.body;

//     // Validate required fields
//     if (!patient_id || !diagnosis || !treatment) {
//       return res.status(400).json({
//         success: false,
//         message: 'Patient ID, diagnosis, and treatment are required'
//       });
//     }

//     // Get doctor ID from authenticated user
//     const doctor_id = await getDoctorId(req.user.user_id);
//     if (!doctor_id) {
//       return res.status(403).json({
//         success: false,
//         message: 'Only doctors can create medical records'
//       });
//     }

//     // Create the record
//     const recordId = await MedicalRecordModel.create({
//       patient_id,
//       doctor_id,
//       record_date: record_date || new Date().toISOString().split('T')[0],
//       diagnosis,
//       treatment,
//       medications,
//       notes,
//       treatment_duration,
//       follow_up_date
//     });

//     // Get the created record
//     const newRecord = await MedicalRecordModel.findById(recordId);
    
//     res.status(201).json({
//       success: true,
//       message: 'Medical record created successfully',
//       record: newRecord
//     });
//   } catch (error) {
//     console.error('Error creating medical record:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to create medical record',
//       error: error.message
//     });
//   }
// };

// // Get all medical records for a patient
// const getPatientRecords = async (req, res) => {
//   try {
//     const { patientId } = req.params;

//     const records = await MedicalRecordModel.findByPatientId(patientId);
    
//     res.status(200).json({
//       success: true,
//       records
//     });
//   } catch (error) {
//     console.error('Error fetching medical records:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to fetch medical records',
//       error: error.message
//     });
//   }
// };

// // Get a single medical record
// const getRecordById = async (req, res) => {
//   try {
//     const { recordId } = req.params;

//     const record = await MedicalRecordModel.findById(recordId);
    
//     if (!record) {
//       return res.status(404).json({
//         success: false,
//         message: 'Medical record not found'
//       });
//     }
    
//     res.status(200).json({
//       success: true,
//       record
//     });
//   } catch (error) {
//     console.error('Error fetching medical record:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to fetch medical record',
//       error: error.message
//     });
//   }
// };

// // Update a medical record
// const updateRecord = async (req, res) => {
//   try {
//     const { recordId } = req.params;
//     const {
//       record_date,
//       diagnosis,
//       treatment,
//       medications,
//       notes,
//       treatment_duration,
//       follow_up_date
//     } = req.body;

//     // Check if record exists and belongs to the doctor
//     const existingRecord = await MedicalRecordModel.findById(recordId);
//     if (!existingRecord) {
//       return res.status(404).json({
//         success: false,
//         message: 'Medical record not found'
//       });
//     }

//     // Get doctor ID from authenticated user
//     const doctor_id = await getDoctorId(req.user.user_id);
//     if (existingRecord.doctor_id !== doctor_id) {
//       return res.status(403).json({
//         success: false,
//         message: 'You can only update your own medical records'
//       });
//     }

//     // Update the record
//     await MedicalRecordModel.update(recordId, {
//       record_date,
//       diagnosis,
//       treatment,
//       medications,
//       notes,
//       treatment_duration,
//       follow_up_date
//     });

//     // Get the updated record
//     const updatedRecord = await MedicalRecordModel.findById(recordId);
    
//     res.status(200).json({
//       success: true,
//       message: 'Medical record updated successfully',
//       record: updatedRecord
//     });
//   } catch (error) {
//     console.error('Error updating medical record:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to update medical record',
//       error: error.message
//     });
//   }
// };

// // Delete a medical record
// const deleteRecord = async (req, res) => {
//   try {
//     const { recordId } = req.params;

//     // Check if record exists and belongs to the doctor
//     const existingRecord = await MedicalRecordModel.findById(recordId);
//     if (!existingRecord) {
//       return res.status(404).json({
//         success: false,
//         message: 'Medical record not found'
//       });
//     }

//     // Get doctor ID from authenticated user
//     const doctor_id = await getDoctorId(req.user.user_id);
//     if (existingRecord.doctor_id !== doctor_id) {
//       return res.status(403).json({
//         success: false,
//         message: 'You can only delete your own medical records'
//       });
//     }

//     await MedicalRecordModel.delete(recordId);
    
//     res.status(200).json({
//       success: true,
//       message: 'Medical record deleted successfully'
//     });
//   } catch (error) {
//     console.error('Error deleting medical record:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to delete medical record',
//       error: error.message
//     });
//   }
// };

// // Get patients for dropdown (patients treated by this doctor)
// const getDoctorPatients = async (req, res) => {
//   try {
//     const doctor_id = await getDoctorId(req.user.user_id);
//     if (!doctor_id) {
//       return res.status(403).json({
//         success: false,
//         message: 'Only doctors can access patient list'
//       });
//     }

//     const patients = await MedicalRecordModel.getDoctorPatients(doctor_id);
    
//     res.status(200).json({
//       success: true,
//       patients
//     });
//   } catch (error) {
//     console.error('Error fetching doctor patients:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to fetch patients',
//       error: error.message
//     });
//   }
// };

// // Helper function to get doctor ID from user ID
// async function getDoctorId(userId) {
//   try {
//     const doctor = await DoctorModel.findByUserId(userId);
//     return doctor ? doctor.doctor_id : null;
//   } catch (error) {
//     console.error('Error getting doctor ID:', error);
//     return null;
//   }
// }

// module.exports = {
//   createRecord,
//   getPatientRecords,
//   getRecordById,
//   updateRecord,
//   deleteRecord,
//   getDoctorPatients
// };


const MedicalRecordModel = require('../models/medicalRecordModel');
const DoctorModel = require('../models/doctorModel');

// Create a new medical record
// const createRecord = async (req, res) => {
//   try {
//     const {
//       // patient_id,
//       record_date,
//       diagnosis,
//       treatment,
//       medications,
//       notes,
//       treatment_duration,
//       follow_up_date
//     } = req.body;

//     console.log(req.body);
//     const patient_id = 2 ;
//     const doctor_id = 2 ;
//     console.log("inside the backend create record");
//     // Validate required fields
//     if (!patient_id || !diagnosis || !treatment) {
//       return res.status(400).json({
//         success: false,
//         message: 'Patient ID, diagnosis, and treatment are required'
//       });
//     }

//     // Get doctor ID from authenticated user
//     // const doctor_id = await getDoctorId(req.user.user_id);
//     // if (!doctor_id) {
//     //   return res.status(403).json({
//     //     success: false,
//     //     message: 'Only doctors can create medical records'
//     //   });
//     // }

//     // Create the record
    
//     const recordId = await MedicalRecordModel.create({
//       patient_id,
//       doctor_id : 2,
//       record_date: record_date || new Date().toISOString().split('T')[0],
//       diagnosis,
//       treatment,
//       medications,
//       notes,
//       treatment_duration,
//       follow_up_date
//     });

//     // Get the created record
//     const newRecord = await MedicalRecordModel.findById(recordId);
    
//     res.status(201).json({
//       success: true,
//       message: 'Medical record created successfully',
//       record: newRecord
//     });
//   } catch (error) {
//     console.error('Error creating medical record:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to create medical record',
//       error: error.message
//     });
//   }
// };


const createRecord = async (req, res) => {
  try {
    const {
      patient_id,
      record_date,
      diagnosis,
      treatment,
      medications,
      notes,
      treatment_duration,
      follow_up_date
    } = req.body;

    console.log("📝 Received medical record data:", req.body);
    
    // Validate required fields
    if (!patient_id || !diagnosis || !treatment) {
      return res.status(400).json({
        success: false,
        message: 'Patient ID, diagnosis, and treatment are required'
      });
    }

    // For now, hardcode doctor_id - remove this later
    const doctor_id = 2;
    console.log(`🩺 Using doctor_id: ${doctor_id}, patient_id: ${patient_id}`);
    // Get doctor ID from authenticated user
    // const doctor_id = await getDoctorId(req.user.user_id);
    // if (!doctor_id) {
    //   return res.status(403).json({
    //     success: false,
    //     message: 'Only doctors can create medical records'
    //   });
    // }


    // Create the record
    const recordId = await MedicalRecordModel.create({
      patient_id,
      doctor_id,
      record_date: record_date || new Date().toISOString().split('T')[0],
      diagnosis,
      treatment,
      medications: medications || [],
      notes,
      treatment_duration,
      follow_up_date
    });

    console.log(`✅ Medical record created with ID: ${recordId}`);


    // Update doctor-patient relationship
    await updateDoctorPatientRelationship(doctor_id, patient_id);


    // Get the created record
    const newRecord = await MedicalRecordModel.findById(recordId);
    
    res.status(201).json({
      success: true,
      message: 'Medical record created successfully',
      record: newRecord
    });
  } catch (error) {
    console.error('Error creating medical record:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create medical record',
      error: error.message
    });
  }
};

// Get all medical records for a patient
const getPatientRecords = async (req, res) => {
  try {
    const { patientId } = req.params;

    const records = await MedicalRecordModel.findByPatientId(patientId);
    
    res.status(200).json({
      success: true,
      records
    });
  } catch (error) {
    console.error('Error fetching medical records:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch medical records',
      error: error.message
    });
  }
};

// Get a single medical record
const getRecordById = async (req, res) => {
  try {
    const { recordId } = req.params;

    const record = await MedicalRecordModel.findById(recordId);
    
    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Medical record not found'
      });
    }
    
    res.status(200).json({
      success: true,
      record
    });
  } catch (error) {
    console.error('Error fetching medical record:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch medical record',
      error: error.message
    });
  }
};

// Update a medical record
const updateRecord = async (req, res) => {
  try {
    const { recordId } = req.params;
    const {
      record_date,
      diagnosis,
      treatment,
      medications,
      notes,
      treatment_duration,
      follow_up_date
    } = req.body;

    // Check if record exists and belongs to the doctor
    const existingRecord = await MedicalRecordModel.findById(recordId);
    if (!existingRecord) {
      return res.status(404).json({
        success: false,
        message: 'Medical record not found'
      });
    }

    // Get doctor ID from authenticated user
    const doctor_id = await getDoctorId(req.user.user_id);
    if (existingRecord.doctor_id !== doctor_id) {
      return res.status(403).json({
        success: false,
        message: 'You can only update your own medical records'
      });
    }

    // Update the record
    await MedicalRecordModel.update(recordId, {
      record_date,
      diagnosis,
      treatment,
      medications,
      notes,
      treatment_duration,
      follow_up_date
    });

    // Get the updated record
    const updatedRecord = await MedicalRecordModel.findById(recordId);
    
    res.status(200).json({
      success: true,
      message: 'Medical record updated successfully',
      record: updatedRecord
    });
  } catch (error) {
    console.error('Error updating medical record:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update medical record',
      error: error.message
    });
  }
};

// Delete a medical record
const deleteRecord = async (req, res) => {
  try {
    const { recordId } = req.params;

    // Check if record exists and belongs to the doctor
    const existingRecord = await MedicalRecordModel.findById(recordId);
    if (!existingRecord) {
      return res.status(404).json({
        success: false,
        message: 'Medical record not found'
      });
    }

    // Get doctor ID from authenticated user
    const doctor_id = await getDoctorId(req.user.user_id);
    if (existingRecord.doctor_id !== doctor_id) {
      return res.status(403).json({
        success: false,
        message: 'You can only delete your own medical records'
      });
    }

    await MedicalRecordModel.delete(recordId);
    
    res.status(200).json({
      success: true,
      message: 'Medical record deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting medical record:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete medical record',
      error: error.message
    });
  }
};

// Get patients for dropdown (patients treated by this doctor)
const getDoctorPatients = async (req, res) => {
  try {
    // const doctor_id = await getDoctorId(req.user.user_id) || 2;
    const doctor_id = 7;
    console.log("Getting doctor id for specific patient");
    if (!doctor_id) {
      return res.status(403).json({
        success: false,
        message: 'Only doctors can access patient list'
      });
    }

    const patients = await MedicalRecordModel.getDoctorPatients(doctor_id);
    
    res.status(200).json({
      success: true,
      patients
    });
  } catch (error) {
    console.error('Error fetching doctor patients:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch patients',
      error: error.message
    });
  }
};


const getPatientDetails = async (req, res) => {
  try {
    const { patientId } = req.params;

    // Get doctor ID from authenticated user
    const doctor_id = await getDoctorId(req.user.user_id);
    if (!doctor_id) {
      return res.status(403).json({
        success: false,
        message: 'Only doctors can access patient details'
      });
    }

    // Verify that this patient is treated by the doctor
    const patients = await MedicalRecordModel.getDoctorPatients(doctor_id);
    const isPatientOfDoctor = patients.some(patient => patient.patient_id == patientId);
    
    if (!isPatientOfDoctor) {
      return res.status(403).json({
        success: false,
        message: 'You can only access details of your own patients'
      });
    }

    const patientDetails = await MedicalRecordModel.getPatientDetails(patientId);
    
    if (!patientDetails) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found'
      });
    }

    // Get medical records for this patient
    const medicalRecords = await MedicalRecordModel.findByPatientId(patientId);

    res.status(200).json({
      success: true,
      patient: patientDetails,
      medicalRecords
    });
  } catch (error) {
    console.error('Error fetching patient details:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch patient details',
      error: error.message
    });
  }
};



// Helper function to get doctor ID from user ID
async function getDoctorId(userId) {
  try {
    const doctor = await DoctorModel.findByUserId(userId);
    return doctor ? doctor.doctor_id : null;
  } catch (error) {
    console.error('Error getting doctor ID:', error);
    return null;
  }
}

async function updateDoctorPatientRelationship(doctorId, patientId) {
  try {
    const { pool } = require('../config/db');
    
    // Check if relationship exists
    const [existing] = await pool.execute(
      'SELECT relationship_id FROM doctor_patient_relationships WHERE doctor_id = ? AND patient_id = ?',
      [doctorId, patientId]
    );

    if (existing.length > 0) {
      // Update existing relationship
      await pool.execute(
        `UPDATE doctor_patient_relationships 
         SET last_consultation_date = CURRENT_TIMESTAMP, 
             total_consultations = total_consultations + 1 
         WHERE doctor_id = ? AND patient_id = ?`,
        [doctorId, patientId]
      );
    } else {
      // Create new relationship
      await pool.execute(
        `INSERT INTO doctor_patient_relationships 
         (doctor_id, patient_id, first_consultation_date, last_consultation_date) 
         VALUES (?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)`,
        [doctorId, patientId]
      );
    }
  } catch (error) {
    console.error('Error updating doctor-patient relationship:', error);
  }
}


module.exports = {
  createRecord,
  getPatientRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
  getDoctorPatients,
  getPatientDetails
};