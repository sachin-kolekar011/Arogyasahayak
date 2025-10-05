const { pool } = require('../config/db');

const DoctorModel = {
  // Create doctor profile
  create: async (doctorData) => {
    const {
      user_id,
      specialization,
      qualification,
      license_number,
      years_of_experience,
      consultation_fee,
      available_slots
    } = doctorData;

    const [result] = await pool.execute(
      `INSERT INTO doctors 
      (user_id, specialization, qualification, license_number, years_of_experience, consultation_fee, available_slots) 
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        user_id,
        specialization,
        qualification,
        license_number,
        years_of_experience,
        consultation_fee,
        JSON.stringify(available_slots)
      ]
    );
    return result;
  },

  // Find doctor by user ID
  findByUserId: async (userId) => {
    const [rows] = await pool.execute(
      `SELECT d.*, u.full_name, u.mobile_number, u.email, u.gender 
       FROM doctors d 
       JOIN users u ON d.user_id = u.user_id 
       WHERE d.user_id = ?`,
      [userId]
    );
    return rows[0];
  },

  // Find doctor by ID
  findById: async (doctorId) => {
    const [rows] = await pool.execute(
      `SELECT d.*, u.full_name, u.mobile_number, u.email, u.gender, u.address, u.village, u.district
       FROM doctors d 
       JOIN users u ON d.user_id = u.user_id 
       WHERE d.doctor_id = ?`,
      [doctorId]
    );
    return rows[0];
  },

  // Get all doctors
  findAll: async (filters = {}) => {
    let query = `
      SELECT d.*, u.full_name, u.mobile_number, u.email, u.gender, u.village, u.district
      FROM doctors d 
      JOIN users u ON d.user_id = u.user_id 
      WHERE 1=1
    `;
    const values = [];

    if (filters.specialization) {
      query += ' AND d.specialization = ?';
      values.push(filters.specialization);
    }

    if (filters.is_available !== undefined) {
      query += ' AND d.is_available = ?';
      values.push(filters.is_available);
    }

    if (filters.village) {
      query += ' AND u.village = ?';
      values.push(filters.village);
    }

    const [rows] = await pool.execute(query, values);
    return rows;
  },

  // Update doctor
  update: async (doctorId, updateData) => {
    const allowedFields = ['specialization', 'qualification', 'years_of_experience', 'consultation_fee', 'available_slots', 'is_available'];
    const fieldsToUpdate = Object.keys(updateData).filter(key => allowedFields.includes(key));
    
    if (fieldsToUpdate.length === 0) {
      throw new Error('No valid fields to update');
    }

    const setClause = fieldsToUpdate.map(field => `${field} = ?`).join(', ');
    const values = fieldsToUpdate.map(field => {
      if (field === 'available_slots') {
        return JSON.stringify(updateData[field]);
      }
      return updateData[field];
    });
    values.push(doctorId);

    const [result] = await pool.execute(
      `UPDATE doctors SET ${setClause} WHERE doctor_id = ?`,
      values
    );
    return result;
  },

  // Get doctor's patients
  getPatients: async (doctorId) => {
    const [rows] = await pool.execute(
      `SELECT DISTINCT p.*, u.full_name, u.mobile_number, u.gender
       FROM doctor_patient_relationships dpr
       JOIN patients p ON dpr.patient_id = p.patient_id
       JOIN users u ON p.user_id = u.user_id
       WHERE dpr.doctor_id = ? AND dpr.is_active = TRUE`,
      [doctorId]
    );
    return rows;
  }
};

module.exports = DoctorModel;