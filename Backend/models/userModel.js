// // Backend/models/userModel.js
// const bcrypt = require('bcryptjs');
// const { v4: uuidv4 } = require('uuid'); // For generating UUIDs
// const { getDB } = require('../config/db'); // Get the MySQL connection pool

// const userModel = {
//   // Find a user by email
//   findByEmail: async (email) => {
//     const db = getDB();
//     const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
//     return rows[0] || null; // Return the first user found or null
//   },

//   // Find a user by ID
//   findById: async (id) => {
//     const db = getDB();
//     const [rows] = await db.execute('SELECT id, username, email, role FROM users WHERE id = ?', [id]);
//     return rows[0] || null;
//   },

//   // Create a new user
//   create: async (username, email, password, role) => {
//     const db = getDB();
//     const id = uuidv4(); // Generate a UUID for the new user
//     const hashedPassword = await bcrypt.hash(password, 10); // Hash the password

//     await db.execute(
//       'INSERT INTO users (id, username, email, password, role) VALUES (?, ?, ?, ?, ?)',
//       [id, username, email, hashedPassword, role]
//     );

//     // Return the newly created user's essential info
//     return { id, username, email, role };
//   },

//   // Method to compare passwords (for login)
//   matchPassword: async (enteredPassword, hashedPassword) => {
//     return await bcrypt.compare(enteredPassword, hashedPassword);
//   },
// };

// module.exports = userModel;




const { pool } = require('../config/db');

const UserModel = {
  // Find user by ID
  findById: async (userId) => {
    const [rows] = await pool.execute(
      'SELECT * FROM users WHERE user_id = ?',
      [userId]
    );
    return rows[0];
  },

  // Find user by mobile number
  findByMobile: async (mobileNumber) => {
    const [rows] = await pool.execute(
      'SELECT * FROM users WHERE mobile_number = ?',
      [mobileNumber]
    );
    return rows[0];
  },

  // Create new user
  create: async (userData) => {
    const {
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
    return result;
  },

  // Update user
  update: async (userId, updateData) => {
    const allowedFields = ['full_name', 'email', 'date_of_birth', 'gender', 'address', 'village', 'district', 'state', 'pincode'];
    const fieldsToUpdate = Object.keys(updateData).filter(key => allowedFields.includes(key));
    
    if (fieldsToUpdate.length === 0) {
      throw new Error('No valid fields to update');
    }

    const setClause = fieldsToUpdate.map(field => `${field} = ?`).join(', ');
    const values = fieldsToUpdate.map(field => updateData[field]);
    values.push(userId);

    const [result] = await pool.execute(
      `UPDATE users SET ${setClause} WHERE user_id = ?`,
      values
    );
    return result;
  },

  // Get all users with filters
  findAll: async (filters = {}) => {
    let query = 'SELECT * FROM users WHERE 1=1';
    const values = [];

    if (filters.user_type) {
      query += ' AND user_type = ?';
      values.push(filters.user_type);
    }

    if (filters.village) {
      query += ' AND village = ?';
      values.push(filters.village);
    }

    const [rows] = await pool.execute(query, values);
    return rows;
  }
};

module.exports = UserModel;