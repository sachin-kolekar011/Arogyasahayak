const { pool } = require('../config/db');

const AmbulanceModel = {
  // Create ambulance service
  create: async (ambulanceData) => {
    const {
      user_id,
      driver_name,
      vehicle_number,
      vehicle_type,
      base_location,
      contact_number
    } = ambulanceData;

    const [result] = await pool.execute(
      `INSERT INTO ambulance_services 
      (user_id, driver_name, vehicle_number, vehicle_type, base_location, contact_number) 
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        user_id,
        driver_name,
        vehicle_number,
        vehicle_type,
        base_location,
        contact_number
      ]
    );
    return result;
  },

  // Find ambulance by user ID
  findByUserId: async (userId) => {
    const [rows] = await pool.execute(
      `SELECT a.*, u.full_name, u.mobile_number, u.email
       FROM ambulance_services a 
       JOIN users u ON a.user_id = u.user_id 
       WHERE a.user_id = ?`,
      [userId]
    );
    return rows[0];
  },

  // Find ambulance by ID
  findById: async (ambulanceId) => {
    const [rows] = await pool.execute(
      `SELECT a.*, u.full_name, u.mobile_number, u.email
       FROM ambulance_services a 
       JOIN users u ON a.user_id = u.user_id 
       WHERE a.ambulance_id = ?`,
      [ambulanceId]
    );
    return rows[0];
  },

  // Get all ambulances
  findAll: async (filters = {}) => {
    let query = `
      SELECT a.*, u.full_name, u.mobile_number, u.email
      FROM ambulance_services a 
      JOIN users u ON a.user_id = u.user_id 
      WHERE 1=1
    `;
    const values = [];

    if (filters.is_available !== undefined) {
      query += ' AND a.is_available = ?';
      values.push(filters.is_available);
    }

    if (filters.vehicle_type) {
      query += ' AND a.vehicle_type = ?';
      values.push(filters.vehicle_type);
    }

    if (filters.base_location) {
      query += ' AND a.base_location LIKE ?';
      values.push(`%${filters.base_location}%`);
    }

    const [rows] = await pool.execute(query, values);
    return rows;
  },

  // Update ambulance
  update: async (ambulanceId, updateData) => {
    const allowedFields = ['driver_name', 'vehicle_number', 'vehicle_type', 'is_available', 'current_location_lat', 'current_location_lng', 'base_location', 'contact_number', 'is_verified'];
    const fieldsToUpdate = Object.keys(updateData).filter(key => allowedFields.includes(key));
    
    if (fieldsToUpdate.length === 0) {
      throw new Error('No valid fields to update');
    }

    const setClause = fieldsToUpdate.map(field => `${field} = ?`).join(', ');
    const values = fieldsToUpdate.map(field => updateData[field]);
    values.push(ambulanceId);

    const [result] = await pool.execute(
      `UPDATE ambulance_services SET ${setClause} WHERE ambulance_id = ?`,
      values
    );
    return result;
  },

  // Get available ambulances near a location
  findNearby: async (lat, lng, radius = 10) => {
    const [rows] = await pool.execute(
      `SELECT a.*, u.full_name, u.mobile_number, u.email,
        ( 6371 * acos( cos( radians(?) ) * cos( radians( a.current_location_lat ) ) 
        * cos( radians( a.current_location_lng ) - radians(?) ) + sin( radians(?) ) 
        * sin( radians( a.current_location_lat ) ) ) ) AS distance 
       FROM ambulance_services a 
       JOIN users u ON a.user_id = u.user_id 
       WHERE a.is_available = TRUE 
       HAVING distance < ? 
       ORDER BY distance 
       LIMIT 10`,
      [lat, lng, lat, radius]
    );
    return rows;
  },

  // Create emergency request
  createEmergencyRequest: async (emergencyData) => {
    const {
      patient_id,
      emergency_type,
      patient_location_lat,
      patient_location_lng,
      patient_address,
      hospital_name,
      notes
    } = emergencyData;

    const [result] = await pool.execute(
      `INSERT INTO emergency_requests 
      (patient_id, emergency_type, patient_location_lat, patient_location_lng, patient_address, hospital_name, notes) 
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        patient_id,
        emergency_type,
        patient_location_lat,
        patient_location_lng,
        patient_address,
        hospital_name,
        notes
      ]
    );
    return result;
  },

  // Update emergency request
  updateEmergencyRequest: async (emergencyId, updateData) => {
    const allowedFields = ['ambulance_id', 'status', 'hospital_location_lat', 'hospital_location_lng', 'estimated_arrival_time', 'notes'];
    const fieldsToUpdate = Object.keys(updateData).filter(key => allowedFields.includes(key));
    
    if (fieldsToUpdate.length === 0) {
      throw new Error('No valid fields to update');
    }

    const setClause = fieldsToUpdate.map(field => `${field} = ?`).join(', ');
    const values = fieldsToUpdate.map(field => updateData[field]);
    
    // Update timestamps based on status
    if (updateData.status === 'dispatched') {
      setClause += ', dispatched_at = CURRENT_TIMESTAMP';
    } else if (updateData.status === 'arrived') {
      setClause += ', arrived_at = CURRENT_TIMESTAMP';
    } else if (updateData.status === 'completed') {
      setClause += ', completed_at = CURRENT_TIMESTAMP';
    }

    values.push(emergencyId);

    const [result] = await pool.execute(
      `UPDATE emergency_requests SET ${setClause} WHERE emergency_id = ?`,
      values
    );
    return result;
  },

  // Get emergency request by ID
  getEmergencyById: async (emergencyId) => {
    const [rows] = await pool.execute(
      `SELECT er.*, p.patient_id, u_p.full_name as patient_name, u_p.mobile_number as patient_mobile,
              a.ambulance_id, a.driver_name, a.vehicle_number
       FROM emergency_requests er
       JOIN patients p ON er.patient_id = p.patient_id
       JOIN users u_p ON p.user_id = u_p.user_id
       LEFT JOIN ambulance_services a ON er.ambulance_id = a.ambulance_id
       WHERE er.emergency_id = ?`,
      [emergencyId]
    );
    return rows[0];
  }
};

module.exports = AmbulanceModel;