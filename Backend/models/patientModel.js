const { pool } = require('../config/db');

const PatientModel = {
  // Create patient profile
  create: async (patientData) => {
    const {
      user_id,
      blood_group,
      emergency_contact_name,
      emergency_contact_number,
      known_allergies,
      chronic_conditions,
      height_cm,
      weight_kg,
      registered_by_samajsevika_id
    } = patientData;

    const [result] = await pool.execute(
      `INSERT INTO patients 
      (user_id, blood_group, emergency_contact_name, emergency_contact_number, known_allergies, chronic_conditions, height_cm, weight_kg, registered_by_samajsevika_id) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        user_id,
        blood_group,
        emergency_contact_name,
        emergency_contact_number,
        known_allergies,
        chronic_conditions,
        height_cm,
        weight_kg,
        registered_by_samajsevika_id
      ]
    );
    return result;
  },

  // Find patient by user ID
  findByUserId: async (userId) => {
    const [rows] = await pool.execute(
      `SELECT p.*, u.full_name, u.mobile_number, u.email, u.gender, u.date_of_birth, u.address, u.village, u.district
       FROM patients p 
       JOIN users u ON p.user_id = u.user_id 
       WHERE p.user_id = ?`,
      [userId]
    );
    return rows[0];
  },

  // Find patient by ID
  findById: async (patientId) => {
    const [rows] = await pool.execute(
      `SELECT p.*, u.full_name, u.mobile_number, u.email, u.gender, u.date_of_birth, u.address, u.village, u.district
       FROM patients p 
       JOIN users u ON p.user_id = u.user_id 
       WHERE p.patient_id = ?`,
      [patientId]
    );
    return rows[0];
  },

  // Get all patients
  findAll: async (filters = {}) => {
    let query = `
      SELECT p.*, u.full_name, u.mobile_number, u.gender, u.village, u.district
      FROM patients p 
      JOIN users u ON p.user_id = u.user_id 
      WHERE 1=1
    `;
    const values = [];

    if (filters.village) {
      query += ' AND u.village = ?';
      values.push(filters.village);
    }

    if (filters.blood_group) {
      query += ' AND p.blood_group = ?';
      values.push(filters.blood_group);
    }

    const [rows] = await pool.execute(query, values);
    return rows;
  },

  // Update patient
  update: async (patientId, updateData) => {
    const allowedFields = ['blood_group', 'emergency_contact_name', 'emergency_contact_number', 'known_allergies', 'chronic_conditions', 'height_cm', 'weight_kg'];
    const fieldsToUpdate = Object.keys(updateData).filter(key => allowedFields.includes(key));
    
    if (fieldsToUpdate.length === 0) {
      throw new Error('No valid fields to update');
    }

    const setClause = fieldsToUpdate.map(field => `${field} = ?`).join(', ');
    const values = fieldsToUpdate.map(field => updateData[field]);
    values.push(patientId);

    const [result] = await pool.execute(
      `UPDATE patients SET ${setClause} WHERE patient_id = ?`,
      values
    );
    return result;
  },

  // Get patient's doctors
  getDoctors: async (patientId) => {
    const [rows] = await pool.execute(
      `SELECT d.*, u.full_name, u.mobile_number, u.email
       FROM doctor_patient_relationships dpr
       JOIN doctors d ON dpr.doctor_id = d.doctor_id
       JOIN users u ON d.user_id = u.user_id
       WHERE dpr.patient_id = ? AND dpr.is_active = TRUE`,
      [patientId]
    );
    return rows;
  }
};

module.exports = PatientModel;