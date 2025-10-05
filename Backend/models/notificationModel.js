// Backend/models/notificationModel.js
const { getDB } = require('../config/db');

const notificationModel = {
  create: async (notificationData) => {
    const db = getDB();
    const { userId, title, message } = notificationData;
    
    const [result] = await db.execute(
      `INSERT INTO notifications 
      (userId, title, message)
      VALUES (?, ?, ?)`,
      [userId, title, message]
    );
    
    return result.insertId;
  },

  findByUserId: async (userId) => {
    const db = getDB();
    const [rows] = await db.execute(
      `SELECT * FROM notifications 
       WHERE userId = ?
       ORDER BY createdAt DESC`,
      [userId]
    );
    
    return rows.map(row => ({
      ...row,
      createdAt: new Date(row.createdAt).toISOString()
    }));
  }
};

module.exports = notificationModel;