// const { pool } = require('../config/db');

// const ConsultationModel = {
//   // Create consultation
//   create: async (consultationData) => {
//     const {
//       appointment_id,
//       doctor_id,
//       patient_id,
//       symptoms_described,
//       doctor_observations,
//       diagnosis,
//       follow_up_required,
//       follow_up_date,
//       consultation_notes
//     } = consultationData;

//     const [result] = await pool.execute(
//       `INSERT INTO consultations 
//       (appointment_id, doctor_id, patient_id, symptoms_described, doctor_observations, diagnosis, follow_up_required, follow_up_date, consultation_notes) 
//       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
//       [
//         appointment_id,
//         doctor_id,
//         patient_id,
//         symptoms_described,
//         doctor_observations,
//         diagnosis,
//         follow_up_required,
//         follow_up_date,
//         consultation_notes
//       ]
//     );
//     return result;
//   },

//   // Find consultation by ID
//   findById: async (consultationId) => {
//     const [rows] = await pool.execute(
//       `SELECT c.*, 
//               p.patient_id, u_p.full_name as patient_name,
//               d.doctor_id, u_d.full_name as doctor_name, d.specialization
//        FROM consultations c
//        JOIN patients p ON c.patient_id = p.patient_id
//        JOIN users u_p ON p.user_id = u_p.user_id
//        JOIN doctors d ON c.doctor_id = d.doctor_id
//        JOIN users u_d ON d.user_id = u_d.user_id
//        WHERE c.consultation_id = ?`,
//       [consultationId]
//     );
//     return rows[0];
//   },

//   // Get consultations by appointment ID
//   findByAppointmentId: async (appointmentId) => {
//     const [rows] = await pool.execute(
//       'SELECT * FROM consultations WHERE appointment_id = ?',
//       [appointmentId]
//     );
//     return rows[0];
//   },

//   // Get all consultations with filters
//   findAll: async (filters = {}) => {
//     let query = `
//       SELECT c.*, 
//              p.patient_id, u_p.full_name as patient_name,
//              d.doctor_id, u_d.full_name as doctor_name, d.specialization
//       FROM consultations c
//       JOIN patients p ON c.patient_id = p.patient_id
//       JOIN users u_p ON p.user_id = u_p.user_id
//       JOIN doctors d ON c.doctor_id = d.doctor_id
//       JOIN users u_d ON d.user_id = u_d.user_id
//       WHERE 1=1
//     `;
//     const values = [];

//     if (filters.doctor_id) {
//       query += ' AND c.doctor_id = ?';
//       values.push(filters.doctor_id);
//     }

//     if (filters.patient_id) {
//       query += ' AND c.patient_id = ?';
//       values.push(filters.patient_id);
//     }

//     query += ' ORDER BY c.consultation_date DESC';

//     const [rows] = await pool.execute(query, values);
//     return rows;
//   },

//   // Update consultation
//   update: async (consultationId, updateData) => {
//     const allowedFields = ['symptoms_described', 'doctor_observations', 'diagnosis', 'follow_up_required', 'follow_up_date', 'consultation_notes'];
//     const fieldsToUpdate = Object.keys(updateData).filter(key => allowedFields.includes(key));
    
//     if (fieldsToUpdate.length === 0) {
//       throw new Error('No valid fields to update');
//     }

//     const setClause = fieldsToUpdate.map(field => `${field} = ?`).join(', ');
//     const values = fieldsToUpdate.map(field => updateData[field]);
//     values.push(consultationId);

//     const [result] = await pool.execute(
//       `UPDATE consultations SET ${setClause} WHERE consultation_id = ?`,
//       values
//     );
//     return result;
//   }
// };

// module.exports = ConsultationModel;


const { pool } = require('../config/db');

const ConsultationModel = {
  // Create consultation
  create: async (consultationData) => {
    const {
      appointment_id,
      doctor_id,
      patient_id,
      symptoms_described,
      doctor_observations,
      diagnosis,
      follow_up_required,
      follow_up_date,
      consultation_notes
    } = consultationData;

    const [result] = await pool.execute(
      `INSERT INTO consultations 
      (appointment_id, doctor_id, patient_id, symptoms_described, doctor_observations, diagnosis, follow_up_required, follow_up_date, consultation_notes) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        appointment_id,
        doctor_id,
        patient_id,
        symptoms_described,
        doctor_observations,
        diagnosis,
        follow_up_required,
        follow_up_date,
        consultation_notes
      ]
    );
    return result;
  },

  // Find consultation by ID
  findById: async (consultationId) => {
    const [rows] = await pool.execute(
      `SELECT c.*, 
              p.patient_id, u_p.full_name as patient_name,
              d.doctor_id, u_d.full_name as doctor_name, d.specialization
       FROM consultations c
       JOIN patients p ON c.patient_id = p.patient_id
       JOIN users u_p ON p.user_id = u_p.user_id
       JOIN doctors d ON c.doctor_id = d.doctor_id
       JOIN users u_d ON d.user_id = u_d.user_id
       WHERE c.consultation_id = ?`,
      [consultationId]
    );
    return rows[0];
  },

  // Get consultations by appointment ID
  findByAppointmentId: async (appointmentId) => {
    const [rows] = await pool.execute(
      'SELECT * FROM consultations WHERE appointment_id = ?',
      [appointmentId]
    );
    return rows[0];
  },

  // Get all consultations with filters
  findAll: async (filters = {}) => {
    let query = `
      SELECT c.*, 
             p.patient_id, u_p.full_name as patient_name,
             d.doctor_id, u_d.full_name as doctor_name, d.specialization
      FROM consultations c
      JOIN patients p ON c.patient_id = p.patient_id
      JOIN users u_p ON p.user_id = u_p.user_id
      JOIN doctors d ON c.doctor_id = d.doctor_id
      JOIN users u_d ON d.user_id = u_d.user_id
      WHERE 1=1
    `;
    const values = [];

    if (filters.doctor_id) {
      query += ' AND c.doctor_id = ?';
      values.push(filters.doctor_id);
    }

    if (filters.patient_id) {
      query += ' AND c.patient_id = ?';
      values.push(filters.patient_id);
    }

    query += ' ORDER BY c.consultation_date DESC';

    const [rows] = await pool.execute(query, values);
    return rows;
  },

  // Update consultation
  update: async (consultationId, updateData) => {
    const allowedFields = ['symptoms_described', 'doctor_observations', 'diagnosis', 'follow_up_required', 'follow_up_date', 'consultation_notes'];
    const fieldsToUpdate = Object.keys(updateData).filter(key => allowedFields.includes(key));
    
    if (fieldsToUpdate.length === 0) {
      throw new Error('No valid fields to update');
    }

    const setClause = fieldsToUpdate.map(field => `${field} = ?`).join(', ');
    const values = fieldsToUpdate.map(field => updateData[field]);
    values.push(consultationId);

    const [result] = await pool.execute(
      `UPDATE consultations SET ${setClause} WHERE consultation_id = ?`,
      values
    );
    return result;
  },

  // Get consultations by doctor
  findByDoctorId: async (doctorId) => {
    const [rows] = await pool.execute(
      `SELECT c.*, p.patient_id, u_p.full_name as patient_name
       FROM consultations c
       JOIN patients p ON c.patient_id = p.patient_id
       JOIN users u_p ON p.user_id = u_p.user_id
       WHERE c.doctor_id = ?
       ORDER BY c.consultation_date DESC`,
      [doctorId]
    );
    return rows;
  },

  // Get consultations by patient
  findByPatientId: async (patientId) => {
    const [rows] = await pool.execute(
      `SELECT c.*, d.doctor_id, u_d.full_name as doctor_name, d.specialization
       FROM consultations c
       JOIN doctors d ON c.doctor_id = d.doctor_id
       JOIN users u_d ON d.user_id = u_d.user_id
       WHERE c.patient_id = ?
       ORDER BY c.consultation_date DESC`,
      [patientId]
    );
    return rows;
  }
};

module.exports = ConsultationModel;