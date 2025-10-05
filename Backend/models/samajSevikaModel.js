const { pool } = require('../config/db');

const SamajSevikaModel = {
  // Create samaj sevika profile
  create: async (samajSevikaData) => {
    const {
      user_id,
      assigned_villages
    } = samajSevikaData;

    const [result] = await pool.execute(
      `INSERT INTO samaj_sevikas 
      (user_id, assigned_villages) 
      VALUES (?, ?)`,
      [
        user_id,
        JSON.stringify(assigned_villages)
      ]
    );
    return result;
  },

  // Find samaj sevika by user ID
  findByUserId: async (userId) => {
    const [rows] = await pool.execute(
      `SELECT s.*, u.full_name, u.mobile_number, u.email, u.gender, u.address, u.village, u.district
       FROM samaj_sevikas s 
       JOIN users u ON s.user_id = u.user_id 
       WHERE s.user_id = ?`,
      [userId]
    );
    return rows[0];
  },

  // Find samaj sevika by ID
  findById: async (samajSevikaId) => {
    const [rows] = await pool.execute(
      `SELECT s.*, u.full_name, u.mobile_number, u.email, u.gender, u.address, u.village, u.district
       FROM samaj_sevikas s 
       JOIN users u ON s.user_id = u.user_id 
       WHERE s.samaj_sevika_id = ?`,
      [samajSevikaId]
    );
    return rows[0];
  },

  // Get all samaj sevikas
  findAll: async (filters = {}) => {
    let query = `
      SELECT s.*, u.full_name, u.mobile_number, u.email, u.gender, u.village, u.district
      FROM samaj_sevikas s 
      JOIN users u ON s.user_id = u.user_id 
      WHERE 1=1
    `;
    const values = [];

    if (filters.village) {
      query += ' AND u.village = ?';
      values.push(filters.village);
    }

    if (filters.is_active !== undefined) {
      query += ' AND s.is_active = ?';
      values.push(filters.is_active);
    }

    const [rows] = await pool.execute(query, values);
    return rows;
  },

  // Update samaj sevika
  update: async (samajSevikaId, updateData) => {
    const allowedFields = ['assigned_villages', 'is_active'];
    const fieldsToUpdate = Object.keys(updateData).filter(key => allowedFields.includes(key));
    
    if (fieldsToUpdate.length === 0) {
      throw new Error('No valid fields to update');
    }

    const setClause = fieldsToUpdate.map(field => {
      if (field === 'assigned_villages') {
        return `${field} = ?`;
      }
      return `${field} = ?`;
    }).join(', ');

    const values = fieldsToUpdate.map(field => {
      if (field === 'assigned_villages') {
        return JSON.stringify(updateData[field]);
      }
      return updateData[field];
    });
    values.push(samajSevikaId);

    const [result] = await pool.execute(
      `UPDATE samaj_sevikas SET ${setClause} WHERE samaj_sevika_id = ?`,
      values
    );
    return result;
  },

  // Get patients registered by samaj sevika
  getRegisteredPatients: async (samajSevikaId) => {
    const [rows] = await pool.execute(
      `SELECT p.*, u.full_name, u.mobile_number, u.gender, u.village
       FROM patients p 
       JOIN users u ON p.user_id = u.user_id 
       WHERE p.registered_by_samajsevika_id = ?`,
      [samajSevikaId]
    );
    return rows;
  },

  // Record visit
  recordVisit: async (visitData) => {
    const {
      samaj_sevika_id,
      patient_id,
      vitals_bp,
      vitals_heart_rate,
      vitals_temperature,
      vitals_blood_sugar,
      symptoms_observed,
      notes,
      follow_up_required
    } = visitData;

    const [result] = await pool.execute(
      `INSERT INTO samajsevika_visits 
      (samaj_sevika_id, patient_id, vitals_bp, vitals_heart_rate, vitals_temperature, vitals_blood_sugar, symptoms_observed, notes, follow_up_required) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        samaj_sevika_id,
        patient_id,
        vitals_bp,
        vitals_heart_rate,
        vitals_temperature,
        vitals_blood_sugar,
        symptoms_observed,
        notes,
        follow_up_required
      ]
    );
    return result;
  },

  // Get visits by samaj sevika
  getVisits: async (samajSevikaId, filters = {}) => {
    let query = `
      SELECT sv.*, p.patient_id, u.full_name as patient_name, u.mobile_number as patient_mobile
      FROM samajsevika_visits sv
      JOIN patients p ON sv.patient_id = p.patient_id
      JOIN users u ON p.user_id = u.user_id
      WHERE sv.samaj_sevika_id = ?
    `;
    const values = [samajSevikaId];

    if (filters.visit_date) {
      query += ' AND DATE(sv.visit_date) = ?';
      values.push(filters.visit_date);
    }

    query += ' ORDER BY sv.visit_date DESC';

    const [rows] = await pool.execute(query, values);
    return rows;
  },

  // Get unsynced visits (for offline functionality)
  getUnsyncedVisits: async (samajSevikaId) => {
    const [rows] = await pool.execute(
      `SELECT * FROM samajsevika_visits 
       WHERE samaj_sevika_id = ? AND sync_status = 'pending'`,
      [samajSevikaId]
    );
    return rows;
  },

  // Mark visits as synced
  markVisitsAsSynced: async (visitIds) => {
    if (visitIds.length === 0) return;
    
    const placeholders = visitIds.map(() => '?').join(',');
    const [result] = await pool.execute(
      `UPDATE samajsevika_visits SET sync_status = 'synced' WHERE visit_id IN (${placeholders})`,
      visitIds
    );
    return result;
  }
};

module.exports = SamajSevikaModel;