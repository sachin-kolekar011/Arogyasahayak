const { pool } = require('../config/db');

const AuthModel = {
  // Find user by login (mobile or email)
  findUserByLogin: async (login) => {
    const [rows] = await pool.execute(
      'SELECT * FROM users WHERE mobile_number = ? OR email = ?',
      [login, login]
    );
    return rows[0];
  },

  // Check if email exists
  checkEmailExists: async (email) => {
    const [rows] = await pool.execute(
      'SELECT user_id FROM users WHERE email = ?',
      [email]
    );
    return rows.length > 0;
  },

  // Check if mobile exists
  checkMobileExists: async (mobile) => {
    const [rows] = await pool.execute(
      'SELECT user_id FROM users WHERE mobile_number = ?',
      [mobile]
    );
    return rows.length > 0;
  },

  // Create new user
  createUser: async (userData) => {
    const {
      user_type = 'patient',
      mobile_number,
      email,
      password_hash,
      full_name,
      date_of_birth,
      gender,
      address,
      village,
      district,
      state,
      pincode
    } = userData;

    const [result] = await pool.execute(
      `INSERT INTO users 
      (user_type, mobile_number, email, password_hash, full_name, date_of_birth, gender, address, village, district, state, pincode) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        user_type,
        mobile_number,
        email,
        password_hash,
        full_name,
        date_of_birth,
        gender,
        address,
        village,
        district,
        state,
        pincode
      ]
    );
    return result.insertId;
  },

  // Find user by ID
  findUserById: async (userId) => {
    const [rows] = await pool.execute(
      'SELECT user_id, user_type, mobile_number, email, full_name, date_of_birth, gender, address, village, district, state, pincode, profile_picture_url, is_active, created_at FROM users WHERE user_id = ?',
      [userId]
    );
    return rows[0];
  }
};

module.exports = AuthModel;