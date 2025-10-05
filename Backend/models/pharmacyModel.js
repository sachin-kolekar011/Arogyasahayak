const { pool } = require('../config/db');

const PharmacyModel = {
  // Create pharmacy
  create: async (pharmacyData) => {
    const {
      user_id,
      pharmacy_name,
      license_number,
      owner_name,
      is_24x7,
      delivery_available,
      delivery_radius_km
    } = pharmacyData;

    const [result] = await pool.execute(
      `INSERT INTO pharmacies 
      (user_id, pharmacy_name, license_number, owner_name, is_24x7, delivery_available, delivery_radius_km) 
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        user_id,
        pharmacy_name,
        license_number,
        owner_name,
        is_24x7,
        delivery_available,
        delivery_radius_km
      ]
    );
    return result;
  },

  // Find pharmacy by user ID
  findByUserId: async (userId) => {
    const [rows] = await pool.execute(
      `SELECT p.*, u.full_name, u.mobile_number, u.email, u.address, u.village, u.district, u.state, u.pincode
       FROM pharmacies p 
       JOIN users u ON p.user_id = u.user_id 
       WHERE p.user_id = ?`,
      [userId]
    );
    return rows[0];
  },

  // Find pharmacy by ID
  findById: async (pharmacyId) => {
    const [rows] = await pool.execute(
      `SELECT p.*, u.full_name, u.mobile_number, u.email, u.address, u.village, u.district, u.state, u.pincode
       FROM pharmacies p 
       JOIN users u ON p.user_id = u.user_id 
       WHERE p.pharmacy_id = ?`,
      [pharmacyId]
    );
    return rows[0];
  },

  // Get all pharmacies
  findAll: async (filters = {}) => {
    let query = `
      SELECT p.*, u.full_name, u.mobile_number, u.email, u.address, u.village, u.district, u.state, u.pincode
      FROM pharmacies p 
      JOIN users u ON p.user_id = u.user_id 
      WHERE 1=1
    `;
    const values = [];

    if (filters.village) {
      query += ' AND u.village = ?';
      values.push(filters.village);
    }

    if (filters.delivery_available !== undefined) {
      query += ' AND p.delivery_available = ?';
      values.push(filters.delivery_available);
    }

    if (filters.is_verified !== undefined) {
      query += ' AND p.is_verified = ?';
      values.push(filters.is_verified);
    }

    const [rows] = await pool.execute(query, values);
    return rows;
  },

  // Update pharmacy
  update: async (pharmacyId, updateData) => {
    const allowedFields = ['pharmacy_name', 'owner_name', 'is_24x7', 'delivery_available', 'delivery_radius_km', 'is_verified'];
    const fieldsToUpdate = Object.keys(updateData).filter(key => allowedFields.includes(key));
    
    if (fieldsToUpdate.length === 0) {
      throw new Error('No valid fields to update');
    }

    const setClause = fieldsToUpdate.map(field => `${field} = ?`).join(', ');
    const values = fieldsToUpdate.map(field => updateData[field]);
    values.push(pharmacyId);

    const [result] = await pool.execute(
      `UPDATE pharmacies SET ${setClause} WHERE pharmacy_id = ?`,
      values
    );
    return result;
  },

  // Get pharmacy stock
  getStock: async (pharmacyId) => {
    const [rows] = await pool.execute(
      `SELECT * FROM medicine_stock WHERE pharmacy_id = ? AND is_available = TRUE`,
      [pharmacyId]
    );
    return rows;
  },

  // Update stock
  updateStock: async (pharmacyId, medicineName, quantity, pricePerUnit, expiryDate) => {
    const [result] = await pool.execute(
      `INSERT INTO medicine_stock (pharmacy_id, medicine_name, quantity, price_per_unit, expiry_date) 
       VALUES (?, ?, ?, ?, ?) 
       ON DUPLICATE KEY UPDATE 
       quantity = VALUES(quantity), price_per_unit = VALUES(price_per_unit), expiry_date = VALUES(expiry_date), last_updated = CURRENT_TIMESTAMP`,
      [pharmacyId, medicineName, quantity, pricePerUnit, expiryDate]
    );
    return result;
  },

  // Search medicines
  searchMedicines: async (medicineName, village = null) => {
    let query = `
      SELECT ms.*, p.pharmacy_name, u.village, u.district, u.address,
      ( 6371 * acos( cos( radians(?) ) * cos( radians( ms.current_location_lat ) ) 
      * cos( radians( ms.current_location_lng ) - radians(?) ) + sin( radians(?) ) 
      * sin( radians( ms.current_location_lat ) ) ) ) AS distance 
      FROM medicine_stock ms
      JOIN pharmacies p ON ms.pharmacy_id = p.pharmacy_id
      JOIN users u ON p.user_id = u.user_id
      WHERE ms.medicine_name LIKE ? AND ms.quantity > 0 AND ms.is_available = TRUE
    `;
    
    const values = [village?.lat || 0, village?.lng || 0, village?.lat || 0, `%${medicineName}%`];

    if (village) {
      query += ' HAVING distance < ? ORDER BY distance';
      values.push(10); // 10 km radius
    } else {
      query += ' ORDER BY ms.price_per_unit ASC';
    }

    const [rows] = await pool.execute(query, values);
    return rows;
  }
};

module.exports = PharmacyModel;