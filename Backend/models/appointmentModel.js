// const { getDB }= require('../config/db');

// class Appointment {
//   static async create(appointmentData) {
//     try {
//       const { doctorId, patientId, date, time, reason, notes, status } = appointmentData;
//       const [result] = await getDB().query(
//         `INSERT INTO appointments 
//         (doctorId, patientId, date, time, reason, notes, status) 
//         VALUES (?, ?, ?, ?, ?, ?, ?)`,
//         [doctorId, patientId, date, time, reason, notes || null, status]
//       );
//       return result;
//     } catch (error) {
//       throw new Error(`Error creating appointment: ${error.message}`);
//     }
//   }

//   static async findById(id) {
//     try {
//       const [rows] = await getDB().query(
//         `SELECT * FROM appointments WHERE id = ?`,
//         [id]
//       );
//       return rows[0];
//     } catch (error) {
//       throw new Error(`Error finding appointment: ${error.message}`);
//     }
//   }

//   static async findAll(filters = {}) {
//     try {
//       let query = `SELECT * FROM appointments WHERE 1=1`;
//       const params = [];
      
//       if (filters.doctorId) {
//         query += ` AND doctorId = ?`;
//         params.push(filters.doctorId);
//       }
      
//       if (filters.patientId) {
//         query += ` AND patientId = ?`;
//         params.push(filters.patientId);
//       }
      
//       if (filters.status) {
//         query += ` AND status = ?`;
//         params.push(filters.status);
//       }
      
//       if (filters.date) {
//         query += ` AND date = ?`;
//         params.push(filters.date);
//       }
      
//       query += ` ORDER BY date DESC, time DESC`;
      
//       const [rows] = await getDB().query(query, params);
//       return rows;
//     } catch (error) {
//       throw new Error(`Error retrieving appointments: ${error.message}`);
//     }
//   }

//   static async update(id, updateData) {
//     try {
//       const { date, time, reason, notes, status } = updateData;
      
//       // Check for time conflict
//       if (date && time) {
//         const conflict = await this.checkTimeConflict(
//           updateData.doctorId || (await this.findById(id)).doctorId,
//           date, 
//           time,
//           id // exclude current appointment
//         );
//         if (conflict) {
//           throw new Error('Time slot already booked');
//         }
//       }
      
//       const [result] = await getDB().query(
//         `UPDATE appointments 
//         SET date = COALESCE(?, date),
//             time = COALESCE(?, time),
//             reason = COALESCE(?, reason),
//             notes = COALESCE(?, notes),
//             status = COALESCE(?, status)
//         WHERE id = ?`,
//         [date, time, reason, notes, status, id]
//       );
      
//       if (result.affectedRows === 0) {
//         throw new Error('Appointment not found');
//       }
      
//       return await this.findById(id);
//     } catch (error) {
//       throw new Error(`Error updating appointment: ${error.message}`);
//     }
//   }

//   static async delete(id) {
//     try {
//       const [result] = await getDB().query(
//         `DELETE FROM appointments WHERE id = ?`,
//         [id]
//       );
      
//       if (result.affectedRows === 0) {
//         throw new Error('Appointment not found');
//       }
      
//       return true;
//     } catch (error) {
//       throw new Error(`Error deleting appointment: ${error.message}`);
//     }
//   }

//   static async checkTimeConflict(doctorId, date, time, excludeId = null) {
//     try {
//       let query = `SELECT id FROM appointments 
//                    WHERE doctorId = ? AND date = ? AND time = ?`;
//       const params = [doctorId, date, time];
      
//       if (excludeId) {
//         query += ` AND id != ?`;
//         params.push(excludeId);
//       }
      
//       const [rows] = await getDB().query(query, params);
//       return rows.length > 0;
//     } catch (error) {
//       throw new Error(`Error checking time conflict: ${error.message}`);
//     }
//   }
// }

// module.exports = Appointment;






const { pool } = require('../config/db');

const AppointmentModel = {
  // Create new appointment
  create: async (appointmentData) => {
    const {
      patient_id,
      doctor_id,
      samaj_sevika_id,
      appointment_date,
      appointment_time,
      appointment_type,
      symptoms,
      reason,
      notes,
      priority
    } = appointmentData;

    const [result] = await pool.execute(
      `INSERT INTO appointments 
      (patient_id, doctor_id, samaj_sevika_id, appointment_date, appointment_time, appointment_type, symptoms, reason, notes, priority) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        patient_id,
        doctor_id,
        samaj_sevika_id,
        appointment_date,
        appointment_time,
        appointment_type,
        symptoms,
        reason,
        notes,
        priority
      ]
    );
    return result;
  },

  // Find appointment by ID
  findById: async (appointmentId) => {
    const [rows] = await pool.execute(
      `SELECT a.*, 
              p.patient_id, u_p.full_name as patient_name, u_p.mobile_number as patient_mobile,
              d.doctor_id, u_d.full_name as doctor_name, u_d.mobile_number as doctor_mobile,
              d.specialization
       FROM appointments a
       JOIN patients p ON a.patient_id = p.patient_id
       JOIN users u_p ON p.user_id = u_p.user_id
       JOIN doctors d ON a.doctor_id = d.doctor_id
       JOIN users u_d ON d.user_id = u_d.user_id
       WHERE a.appointment_id = ?`,
      [appointmentId]
    );
    return rows[0];
  },

  // Get all appointments with filters
  findAll: async (filters = {}) => {
    let query = `
      SELECT a.*, 
             p.patient_id, u_p.full_name as patient_name, u_p.mobile_number as patient_mobile,
             d.doctor_id, u_d.full_name as doctor_name, u_d.mobile_number as doctor_mobile,
             d.specialization
      FROM appointments a
      JOIN patients p ON a.patient_id = p.patient_id
      JOIN users u_p ON p.user_id = u_p.user_id
      JOIN doctors d ON a.doctor_id = d.doctor_id
      JOIN users u_d ON d.user_id = u_d.user_id
      WHERE 1=1
    `;
    const values = [];

    if (filters.doctor_id) {
      query += ' AND a.doctor_id = ?';
      values.push(filters.doctor_id);
    }

    if (filters.patient_id) {
      query += ' AND a.patient_id = ?';
      values.push(filters.patient_id);
    }

    if (filters.status) {
      query += ' AND a.status = ?';
      values.push(filters.status);
    }

    if (filters.appointment_date) {
      query += ' AND a.appointment_date = ?';
      values.push(filters.appointment_date);
    }

    query += ' ORDER BY a.appointment_date DESC, a.appointment_time DESC';

    const [rows] = await pool.execute(query, values);
    return rows;
  },

  // Update appointment
  update: async (appointmentId, updateData) => {
    const allowedFields = ['status', 'appointment_date', 'appointment_time', 'symptoms', 'reason', 'notes', 'priority', 'meeting_link'];
    const fieldsToUpdate = Object.keys(updateData).filter(key => allowedFields.includes(key));
    
    if (fieldsToUpdate.length === 0) {
      throw new Error('No valid fields to update');
    }

    const setClause = fieldsToUpdate.map(field => `${field} = ?`).join(', ');
    const values = fieldsToUpdate.map(field => updateData[field]);
    values.push(appointmentId);

    const [result] = await pool.execute(
      `UPDATE appointments SET ${setClause} WHERE appointment_id = ?`,
      values
    );
    return result;
  },

  // Delete appointment
  delete: async (appointmentId) => {
    const [result] = await pool.execute(
      'DELETE FROM appointments WHERE appointment_id = ?',
      [appointmentId]
    );
    return result;
  },

  // Check for time slot conflict
  checkTimeConflict: async (doctorId, date, time) => {
    const [rows] = await pool.execute(
      `SELECT appointment_id FROM appointments 
       WHERE doctor_id = ? AND appointment_date = ? AND appointment_time = ? 
       AND status IN ('scheduled', 'confirmed')`,
      [doctorId, date, time]
    );
    return rows.length > 0;
  }
};

module.exports = AppointmentModel;