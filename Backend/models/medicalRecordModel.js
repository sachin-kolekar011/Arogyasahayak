// // Backend/models/medicalRecordModel.js
// const { getDB } = require('../config/db');

// const medicalRecordModel = {
//   // Create a new medical record
//   create: async (recordData) => {
//     const db = getDB();
//     const {
//       patientId,
//       doctorId,
//       recordDate,
//       diagnosis,
//       treatment,
//       medications,
//       notes,
//       treatmentDuration,
//       followUpDate
//     } = recordData;
    
//     const [result] = await db.execute(
//       `INSERT INTO medical_records 
//       (patientId, doctorId, recordDate, diagnosis, treatment, medications, 
//        notes, treatmentDuration, followUpDate)
//       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
//       [
//         patientId,
//         doctorId,
//         new Date(recordDate),
//         diagnosis,
//         treatment,
//         JSON.stringify(medications),
//         notes || null,
//         treatmentDuration || null,
//         followUpDate ? new Date(followUpDate) : null
//       ]
//     );
//     console.log('Medical record created:', result);
//     return result.insertId;
//   },

//   // Get all medical records for a specific patient
//   findByPatientId: async (patientId) => {
//     const db = getDB();
//     const [rows] = await db.execute(
//       `SELECT mr.*, u.username as doctorName, u.email as doctorEmail
//        FROM medical_records mr
//        JOIN users u ON mr.doctorId = u.id
//        WHERE mr.patientId = ?
//        ORDER BY mr.recordDate DESC`,
//       [patientId]
//     );
    
//     return rows.map(row => ({
//       ...row,
//       medications: JSON.parse(row.medications),
//       recordDate: new Date(row.recordDate).toISOString().split('T')[0],
//       followUpDate: row.followUpDate ? new Date(row.followUpDate).toISOString().split('T')[0] : null
//     }));
//   },

//   // Get a single medical record by ID
//   findById: async (recordId) => {
//     const db = getDB();
//     const [rows] = await db.execute(
//       `SELECT mr.*, u.username as doctorName, u.email as doctorEmail
//        FROM medical_records mr
//        JOIN users u ON mr.doctorId = u.id
//        WHERE mr.id = ?`,
//       [recordId]
//     );
    
//     if (rows.length === 0) return null;
    
//     const record = rows[0];
//     return {
//       ...record,
//       medications: JSON.parse(record.medications),
//       recordDate: new Date(record.recordDate).toISOString().split('T')[0],
//       followUpDate: record.followUpDate ? new Date(record.followUpDate).toISOString().split('T')[0] : null
//     };
//   },

//   // Update a medical record
//   update: async (recordId, recordData) => {
//     const db = getDB();
//     const {
//       recordDate,
//       diagnosis,
//       treatment,
//       medications,
//       notes,
//       treatmentDuration,
//       followUpDate
//     } = recordData;
    
//     await db.execute(
//       `UPDATE medical_records 
//        SET recordDate = ?, diagnosis = ?, treatment = ?, medications = ?, 
//            notes = ?, treatmentDuration = ?, followUpDate = ?
//        WHERE id = ?`,
//       [
//         new Date(recordDate),
//         diagnosis,
//         treatment,
//         JSON.stringify(medications),
//         notes || null,
//         treatmentDuration || null,
//         followUpDate ? new Date(followUpDate) : null,
//         recordId
//       ]
//     );
    
//     return recordId;
//   },

//   // Delete a medical record
//   delete: async (recordId) => {
//     const db = getDB();
//     await db.execute(
//       'DELETE FROM medical_records WHERE id = ?',
//       [recordId]
//     );
    
//     return recordId;
//   }
// };

// module.exports = medicalRecordModel;




// const { pool } = require('../config/db');

// const MedicalRecordModel = {
//   // Create a new medical record
//   create: async (recordData) => {
//     const {
//       patient_id,
//       doctor_id,
//       record_date,
//       diagnosis,
//       treatment,
//       medications,
//       notes,
//       treatment_duration,
//       follow_up_date
//     } = recordData;

//     const [result] = await pool.execute(
//       `INSERT INTO medical_records 
//       (patient_id, doctor_id, record_date, diagnosis, treatment, medications, 
//        notes, treatment_duration, follow_up_date)
//       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
//       [
//         patient_id,
//         doctor_id,
//         new Date(record_date),
//         diagnosis,
//         treatment,
//         JSON.stringify(medications || []),
//         notes || null,
//         treatment_duration || null,
//         follow_up_date ? new Date(follow_up_date) : null
//       ]
//     );
//     return result.insertId;
//   },

//   // Get all medical records for a specific patient
//   findByPatientId: async (patientId) => {
//     const [rows] = await pool.execute(
//       `SELECT mr.*, 
//               d.doctor_id, u_d.full_name as doctor_name, d.specialization,
//               p.patient_id, u_p.full_name as patient_name
//        FROM medical_records mr
//        JOIN doctors d ON mr.doctor_id = d.doctor_id
//        JOIN users u_d ON d.user_id = u_d.user_id
//        JOIN patients p ON mr.patient_id = p.patient_id
//        JOIN users u_p ON p.user_id = u_p.user_id
//        WHERE mr.patient_id = ?
//        ORDER BY mr.record_date DESC`,
//       [patientId]
//     );
    
//     return rows.map(row => ({
//       ...row,
//       medications: row.medications ? JSON.parse(row.medications) : [],
//       record_date: new Date(row.record_date).toISOString().split('T')[0],
//       follow_up_date: row.follow_up_date ? new Date(row.follow_up_date).toISOString().split('T')[0] : null
//     }));
//   },

//   // Get a single medical record by ID
//   findById: async (recordId) => {
//     const [rows] = await pool.execute(
//       `SELECT mr.*, 
//               d.doctor_id, u_d.full_name as doctor_name, d.specialization,
//               p.patient_id, u_p.full_name as patient_name
//        FROM medical_records mr
//        JOIN doctors d ON mr.doctor_id = d.doctor_id
//        JOIN users u_d ON d.user_id = u_d.user_id
//        JOIN patients p ON mr.patient_id = p.patient_id
//        JOIN users u_p ON p.user_id = u_p.user_id
//        WHERE mr.record_id = ?`,
//       [recordId]
//     );
    
//     if (rows.length === 0) return null;
    
//     const record = rows[0];
//     return {
//       ...record,
//       medications: record.medications ? JSON.parse(record.medications) : [],
//       record_date: new Date(record.record_date).toISOString().split('T')[0],
//       follow_up_date: record.follow_up_date ? new Date(record.follow_up_date).toISOString().split('T')[0] : null
//     };
//   },

//   // Update a medical record
//   update: async (recordId, recordData) => {
//     const {
//       record_date,
//       diagnosis,
//       treatment,
//       medications,
//       notes,
//       treatment_duration,
//       follow_up_date
//     } = recordData;
    
//     await pool.execute(
//       `UPDATE medical_records 
//        SET record_date = ?, diagnosis = ?, treatment = ?, medications = ?, 
//            notes = ?, treatment_duration = ?, follow_up_date = ?
//        WHERE record_id = ?`,
//       [
//         new Date(record_date),
//         diagnosis,
//         treatment,
//         JSON.stringify(medications || []),
//         notes || null,
//         treatment_duration || null,
//         follow_up_date ? new Date(follow_up_date) : null,
//         recordId
//       ]
//     );
    
//     return recordId;
//   },

//   // Delete a medical record
//   delete: async (recordId) => {
//     await pool.execute(
//       'DELETE FROM medical_records WHERE record_id = ?',
//       [recordId]
//     );
    
//     return recordId;
//   },

//   // Get patients treated by a specific doctor
//   getDoctorPatients: async (doctorId) => {
//     const [rows] = await pool.execute(
//       `SELECT DISTINCT p.patient_id, u.full_name, u.mobile_number, u.village
//        FROM doctor_patient_relationships dpr
//        JOIN patients p ON dpr.patient_id = p.patient_id
//        JOIN users u ON p.user_id = u.user_id
//        WHERE dpr.doctor_id = ? AND dpr.is_active = TRUE
//        ORDER BY u.full_name`,
//       [doctorId]
//     );
//     return rows;
//   }
// };

// module.exports = MedicalRecordModel;


// const { pool } = require('../config/db');

// const MedicalRecordModel = {
//   // Create a new medical record
//   create: async (recordData) => {
//     const {
//       patient_id,
//       doctor_id,
//       record_date,
//       diagnosis,
//       treatment,
//       medications,
//       notes,
//       treatment_duration,
//       follow_up_date
//     } = recordData;

//     const [result] = await pool.execute(
//       `INSERT INTO medical_records 
//       (patient_id, doctor_id, record_date, diagnosis, treatment, medications, 
//        notes, treatment_duration, follow_up_date)
//       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
//       [
//         patient_id,
//         doctor_id,
//         new Date(record_date),
//         diagnosis,
//         treatment,
//         JSON.stringify(medications || []),
//         notes || null,
//         treatment_duration || null,
//         follow_up_date ? new Date(follow_up_date) : null
//       ]
//     );
//     return result.insertId;
//   },

//   // Get all medical records for a specific patient
//   findByPatientId: async (patientId) => {
//     const [rows] = await pool.execute(
//       `SELECT mr.*, 
//               d.doctor_id, u_d.full_name as doctor_name, d.specialization,
//               p.patient_id, u_p.full_name as patient_name
//        FROM users mr
//        JOIN doctors d ON mr.doctor_id = d.doctor_id
//        JOIN users u_d ON d.user_id = u_d.user_id
//        JOIN patients p ON mr.patient_id = p.patient_id
//        JOIN users u_p ON p.user_id = u_p.user_id
//        WHERE mr.patient_id = ?
//        ORDER BY mr.record_date DESC`,
//       [patientId]
//     );
    
//     return rows.map(row => ({
//       ...row,
//       medications: row.medications ? JSON.parse(row.medications) : [],
//       record_date: new Date(row.record_date).toISOString().split('T')[0],
//       follow_up_date: row.follow_up_date ? new Date(row.follow_up_date).toISOString().split('T')[0] : null
//     }));
//   },

//   // Get a single medical record by ID
//   findById: async (recordId) => {
//     const [rows] = await pool.execute(
//       `SELECT mr.*, 
//               d.doctor_id, u_d.full_name as doctor_name, d.specialization,
//               p.patient_id, u_p.full_name as patient_name
//        FROM medical_records mr
//        JOIN doctors d ON mr.doctor_id = d.doctor_id
//        JOIN users u_d ON d.user_id = u_d.user_id
//        JOIN patients p ON mr.patient_id = p.patient_id
//        JOIN users u_p ON p.user_id = u_p.user_id
//        WHERE mr.record_id = ?`,
//       [recordId]
//     );
    
//     if (rows.length === 0) return null;
    
//     const record = rows[0];
//     return {
//       ...record,
//       medications: record.medications ? JSON.parse(record.medications) : [],
//       record_date: new Date(record.record_date).toISOString().split('T')[0],
//       follow_up_date: record.follow_up_date ? new Date(record.follow_up_date).toISOString().split('T')[0] : null
//     };
//   },

//   // Update a medical record
//   update: async (recordId, recordData) => {
//     const {
//       record_date,
//       diagnosis,
//       treatment,
//       medications,
//       notes,
//       treatment_duration,
//       follow_up_date
//     } = recordData;
    
//     await pool.execute(
//       `UPDATE medical_records 
//        SET record_date = ?, diagnosis = ?, treatment = ?, medications = ?, 
//            notes = ?, treatment_duration = ?, follow_up_date = ?
//        WHERE record_id = ?`,
//       [
//         new Date(record_date),
//         diagnosis,
//         treatment,
//         JSON.stringify(medications || []),
//         notes || null,
//         treatment_duration || null,
//         follow_up_date ? new Date(follow_up_date) : null,
//         recordId
//       ]
//     );
    
//     return recordId;
//   },

//   // Delete a medical record
//   delete: async (recordId) => {
//     await pool.execute(
//       'DELETE FROM medical_records WHERE record_id = ?',
//       [recordId]
//     );
    
//     return recordId;
//   },

//   // Get patients treated by a specific doctor
//   getDoctorPatients: async (doctorId) => {
//     const [rows] = await pool.execute(
//       `SELECT DISTINCT p.patient_id, u.full_name, u.mobile_number, u.village
//        FROM doctor_patient_relationships dpr
//        JOIN patients p ON dpr.patient_id = p.patient_id
//        JOIN users u ON p.user_id = u.user_id
//        WHERE dpr.doctor_id = ? AND dpr.is_active = TRUE
//        ORDER BY u.full_name`,
//       [doctorId]
//     );
//     return rows;
//   }
// };

// module.exports = MedicalRecordModel;










const { pool } = require('../config/db');

const MedicalRecordModel = {
  // Create a new medical record
  create: async (recordData) => {
    const {
      patient_id,
      doctor_id,
      record_date,
      diagnosis,
      treatment,
      medications,
      notes,
      treatment_duration,
      follow_up_date
    } = recordData;

    console.log("💾 Saving to database:", { patient_id, doctor_id, diagnosis });

    const [result] = await pool.execute(
      `INSERT INTO medical_records 
      (patient_id, doctor_id, record_date, diagnosis, treatment, medications, 
       notes, treatment_duration, follow_up_date)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        patient_id,
        doctor_id,
        new Date(record_date),
        diagnosis,
        treatment,
        JSON.stringify(medications || []),
        notes || null,
        treatment_duration || null,
        follow_up_date ? new Date(follow_up_date) : null
      ]
    );
    console.log(`✅ Database insert successful, ID: ${result.insertId}`);
    return result.insertId;
  },

  // Get all medical records for a specific patient - FIXED THE TYPO HERE
  findByPatientId: async (patientId) => {
    console.log(`🔍 Fetching records for patient_id: ${patientId}`);
    const [rows] = await pool.execute(
      `SELECT mr.*, 
              d.doctor_id, u_d.full_name as doctor_name, d.specialization,
              p.patient_id, u_p.full_name as patient_name
       FROM medical_records mr  -- FIXED: was 'users mr' which is wrong
       JOIN doctors d ON mr.doctor_id = d.doctor_id
       JOIN users u_d ON d.user_id = u_d.user_id
       JOIN patients p ON mr.patient_id = p.patient_id
       JOIN users u_p ON p.user_id = u_p.user_id
       WHERE mr.patient_id = ?
       ORDER BY mr.record_date DESC`,
      [patientId]
    );
    
    console.log(`📋 Found ${rows.length} records for patient ${patientId}`);
    
    return rows.map(row => ({
      ...row,
      medications: row.medications ? JSON.parse(row.medications) : [],
      record_date: new Date(row.record_date).toISOString().split('T')[0],
      follow_up_date: row.follow_up_date ? new Date(row.follow_up_date).toISOString().split('T')[0] : null
    }));
  },

  // ... keep the rest of your model methods the same
  // Get a single medical record by ID
  findById: async (recordId) => {
    const [rows] = await pool.execute(
      `SELECT mr.*, 
              d.doctor_id, u_d.full_name as doctor_name, d.specialization,
              p.patient_id, u_p.full_name as patient_name
       FROM medical_records mr
       JOIN doctors d ON mr.doctor_id = d.doctor_id
       JOIN users u_d ON d.user_id = u_d.user_id
       JOIN patients p ON mr.patient_id = p.patient_id
       JOIN users u_p ON p.user_id = u_p.user_id
       WHERE mr.record_id = ?`,
      [recordId]
    );
    
    if (rows.length === 0) return null;
    
    const record = rows[0];
    console.log(record);
    return {
      ...record,
      // medications: record.medications ? JSON.parse(record.medications) : [],
      medications: record.medications ,
      record_date: new Date(record.record_date).toISOString().split('T')[0],
      follow_up_date: record.follow_up_date ? new Date(record.follow_up_date).toISOString().split('T')[0] : null
    };
  },

  // Update a medical record
  update: async (recordId, recordData) => {
    const {
      record_date,
      diagnosis,
      treatment,
      medications,
      notes,
      treatment_duration,
      follow_up_date
    } = recordData;
    
    await pool.execute(
      `UPDATE medical_records 
       SET record_date = ?, diagnosis = ?, treatment = ?, medications = ?, 
           notes = ?, treatment_duration = ?, follow_up_date = ?
       WHERE record_id = ?`,
      [
        new Date(record_date),
        diagnosis,
        treatment,
        JSON.stringify(medications || []),
        notes || null,
        treatment_duration || null,
        follow_up_date ? new Date(follow_up_date) : null,
        recordId
      ]
    );
    
    return recordId;
  },

  // Delete a medical record
  delete: async (recordId) => {
    await pool.execute(
      'DELETE FROM medical_records WHERE record_id = ?',
      [recordId]
    );
    
    return recordId;
  },

  // Get patients treated by a specific doctor
//   getDoctorPatients: async (doctorId) => {
//     const [rows] = await pool.execute(
//       `SELECT DISTINCT p.patient_id, u.full_name, u.mobile_number, u.village
//        FROM doctor_patient_relationships dpr
//        JOIN patients p ON dpr.patient_id = p.patient_id
//        JOIN users u ON p.user_id = u.user_id
//        WHERE dpr.doctor_id = ? AND dpr.is_active = TRUE
//        ORDER BY u.full_name`,
//       [doctorId]
//     );
//     return rows;
//   }
// };


 getDoctorPatients: async (doctorId) => {
    const [rows] = await pool.execute(
      `SELECT DISTINCT 
        p.patient_id, 
        u.full_name, 
        u.mobile_number,
        u.date_of_birth,
        TIMESTAMPDIFF(YEAR, u.date_of_birth, CURDATE()) AS age,
        u.gender,
        u.village,
        u.district,
        p.blood_group,
        p.emergency_contact_name,
        p.emergency_contact_number,
        p.known_allergies,
        p.chronic_conditions,
        p.height_cm,
        p.weight_kg,
        dpr.first_consultation_date,
        dpr.last_consultation_date,
        dpr.total_consultations,
        (SELECT diagnosis FROM medical_records 
         WHERE patient_id = p.patient_id AND doctor_id = ?
         ORDER BY record_date DESC LIMIT 1) as latest_diagnosis
       FROM doctor_patient_relationships dpr
       JOIN patients p ON dpr.patient_id = p.patient_id
       JOIN users u ON p.user_id = u.user_id
       WHERE dpr.doctor_id = ? AND dpr.is_active = TRUE
       ORDER BY u.full_name`,
      [doctorId, doctorId]
    );
    return rows;
  },

  getPatientDetails: async (patientId) => {
    const [rows] = await pool.execute(
      `SELECT 
        p.patient_id,
        u.full_name,
        u.mobile_number,
        u.email,
        u.date_of_birth,
        TIMESTAMPDIFF(YEAR, u.date_of_birth, CURDATE()) AS age,
        u.gender,
        u.address,
        u.village,
        u.district,
        u.state,
        u.pincode,
        p.blood_group,
        p.emergency_contact_name,
        p.emergency_contact_number,
        p.known_allergies,
        p.chronic_conditions,
        p.height_cm,
        p.weight_kg,
        p.registration_date
       FROM patients p
       JOIN users u ON p.user_id = u.user_id
       WHERE p.patient_id = ?`,
      [patientId]
    );
    return rows[0] || null;
  }
};

module.exports = MedicalRecordModel;