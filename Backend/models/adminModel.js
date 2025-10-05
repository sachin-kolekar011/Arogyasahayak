const { pool } = require('../config/db');

const AdminModel = {
  // Get system statistics
  getSystemStats: async () => {
    const [userCount] = await pool.execute('SELECT COUNT(*) as count FROM users');
    const [patientCount] = await pool.execute('SELECT COUNT(*) as count FROM patients');
    const [doctorCount] = await pool.execute('SELECT COUNT(*) as count FROM doctors');
    const [appointmentCount] = await pool.execute('SELECT COUNT(*) as count FROM appointments');
    const [pharmacyCount] = await pool.execute('SELECT COUNT(*) as count FROM pharmacies');
    const [ambulanceCount] = await pool.execute('SELECT COUNT(*) as count FROM ambulance_services');

    return {
      users: userCount[0].count,
      patients: patientCount[0].count,
      doctors: doctorCount[0].count,
      appointments: appointmentCount[0].count,
      pharmacies: pharmacyCount[0].count,
      ambulances: ambulanceCount[0].count
    };
  },

  // Get recent activities
  getRecentActivities: async (limit = 10) => {
    const [rows] = await pool.execute(`
      (SELECT 'appointment' as type, appointment_id as id, created_at as date, CONCAT('Appointment created with ID: ', appointment_id) as description FROM appointments ORDER BY created_at DESC LIMIT ?)
      UNION ALL
      (SELECT 'user' as type, user_id as id, created_at as date, CONCAT('User registered: ', full_name) as description FROM users ORDER BY created_at DESC LIMIT ?)
      UNION ALL
      (SELECT 'consultation' as type, consultation_id as id, consultation_date as date, CONCAT('Consultation completed: ', consultation_id) as description FROM consultations ORDER BY consultation_date DESC LIMIT ?)
      ORDER BY date DESC
      LIMIT ?
    `, [limit, limit, limit, limit]);
    return rows;
  },

  // Get appointments by status
  getAppointmentsByStatus: async () => {
    const [rows] = await pool.execute(`
      SELECT status, COUNT(*) as count 
      FROM appointments 
      GROUP BY status
    `);
    return rows;
  },

  // Get users by type
  getUsersByType: async () => {
    const [rows] = await pool.execute(`
      SELECT user_type, COUNT(*) as count 
      FROM users 
      GROUP BY user_type
    `);
    return rows;
  },

  // Get popular specialties
  getPopularSpecialties: async () => {
    const [rows] = await pool.execute(`
      SELECT specialization, COUNT(*) as count 
      FROM doctors 
      GROUP BY specialization 
      ORDER BY count DESC 
      LIMIT 10
    `);
    return rows;
  },

  // Get appointments trend (last 30 days)
  getAppointmentsTrend: async () => {
    const [rows] = await pool.execute(`
      SELECT DATE(created_at) as date, COUNT(*) as count 
      FROM appointments 
      WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
      GROUP BY DATE(created_at) 
      ORDER BY date
    `);
    return rows;
  }
};

module.exports = AdminModel;