// const Appointment = require('../models/appointmentModel');

// // Create new appointment
// const createAppointment = async (req, res) => {
//   try {
//     const { doctorId, date, time, reason, notes } = req.body;
//     const patientId = req.body.patientId; // In real app, get from auth token
//     console.log(req.body) ;

//     // Validate required fields
//     if (!doctorId || !date || !time || !reason) {
//       return res.status(400).json({
//         success: false,
//         message: 'Doctor ID, date, time, and reason are required'
//       });
//     }

//     // Check for time slot conflict
//     const conflictExists = await Appointment.checkTimeConflict(doctorId, date, time);
//     if (conflictExists) {
//       return res.status(409).json({
//         success: false,
//         message: 'Time slot already booked for this doctor'
//       });
//     }

//     // Create new appointment
//     const result = await Appointment.create({
//       doctorId,
//       patientId,
//       date,
//       time,
//       reason,
//       notes,
//       status: 'pending'
//     });

//     res.status(201).json({
//       success: true,
//       message: 'Appointment requested successfully',
//       appointmentId: result.insertId
//     });
//   } catch (error) {
//     console.error('Appointment creation error:', error);
//     res.status(500).json({
//       success: false,
//       message: error.message || 'Internal server error'
//     });
//   }
// };

// // Get appointment by ID
// const getAppointmentById = async (req, res) => {
//   try {
//     const appointment = await Appointment.findById(req.params.id);
    
//     if (!appointment) {
//       return res.status(404).json({
//         success: false,
//         message: 'Appointment not found'
//       });
//     }
    
//     res.json({
//       success: true,
//       data: appointment
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message || 'Internal server error'
//     });
//   }
// };

// // Get all appointments with filters
// const getAppointments = async (req, res) => {
//   try {
//     const filters = {};
    
//     if (req.query.doctorId) filters.doctorId = req.query.doctorId;
//     if (req.query.patientId) filters.patientId = req.query.patientId;
//     if (req.query.status) filters.status = req.query.status;
//     if (req.query.date) filters.date = req.query.date;
    
//     const appointments = await Appointment.findAll(filters);
    
//     res.json({
//       success: true,
//       count: appointments.length,
//       data: appointments
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message || 'Internal server error'
//     });
//   }
// };

// // Update appointment
// const updateAppointment = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const updateData = req.body;
    
//     // Validate required fields for update
//     if (Object.keys(updateData).length === 0) {
//       return res.status(400).json({
//         success: false,
//         message: 'No update data provided'
//       });
//     }
    
//     const updatedAppointment = await Appointment.update(id, updateData);
    
//     res.json({
//       success: true,
//       message: 'Appointment updated successfully',
//       data: updatedAppointment
//     });
//   } catch (error) {
//     const statusCode = error.message.includes('Time slot') ? 409 : 
//                       error.message.includes('not found') ? 404 : 500;
                      
//     res.status(statusCode).json({
//       success: false,
//       message: error.message || 'Internal server error'
//     });
//   }
// };

// // Delete appointment
// const deleteAppointment = async (req, res) => {
//   try {
//     const { id } = req.params;
    
//     await Appointment.delete(id);
    
//     res.json({
//       success: true,
//       message: 'Appointment deleted successfully'
//     });
//   } catch (error) {
//     const statusCode = error.message.includes('not found') ? 404 : 500;
    
//     res.status(statusCode).json({
//       success: false,
//       message: error.message || 'Internal server error'
//     });
//   }
// };

// module.exports = {
//   createAppointment,
//   getAppointmentById,
//   getAppointments,
//   updateAppointment,
//   deleteAppointment
// };










const AppointmentModel = require('../models/appointmentModel');

const appointmentController = {
  // Create new appointment
  createAppointment: async (req, res) => {
    try {
      const { 
        doctor_id, 
        appointment_date, 
        appointment_time, 
        appointment_type, 
        symptoms, 
        reason, 
        notes, 
        priority 
      } = req.body;

      // In real app, get patient_id from authenticated user
      const patient_id = req.body.patient_id || (req.user.user_type === 'patient' ? await getPatientId(req.user.user_id) : null);

      if (!patient_id) {
        return res.status(400).json({
          success: false,
          message: 'Patient ID is required'
        });
      }

      // Validate required fields
      if (!doctor_id || !appointment_date || !appointment_time || !appointment_type) {
        return res.status(400).json({
          success: false,
          message: 'Doctor ID, date, time, and appointment type are required'
        });
      }

      // Check for time slot conflict
      const conflictExists = await AppointmentModel.checkTimeConflict(doctor_id, appointment_date, appointment_time);
      if (conflictExists) {
        return res.status(409).json({
          success: false,
          message: 'Time slot already booked for this doctor'
        });
      }

      // Create new appointment
      const result = await AppointmentModel.create({
        patient_id,
        doctor_id,
        samaj_sevika_id: req.body.samaj_sevika_id || null,
        appointment_date,
        appointment_time,
        appointment_type,
        symptoms,
        reason,
        notes,
        priority: priority || 'medium'
      });

      res.status(201).json({
        success: true,
        message: 'Appointment requested successfully',
        appointmentId: result.insertId
      });
    } catch (error) {
      console.error('Appointment creation error:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get appointment by ID
  getAppointmentById: async (req, res) => {
    try {
      const appointment = await AppointmentModel.findById(req.params.id);
      
      if (!appointment) {
        return res.status(404).json({
          success: false,
          message: 'Appointment not found'
        });
      }
      
      res.json({
        success: true,
        data: appointment
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get all appointments with filters
  getAppointments: async (req, res) => {
    try {
      const filters = {};
      
      if (req.query.doctor_id) filters.doctor_id = req.query.doctor_id;
      if (req.query.patient_id) filters.patient_id = req.query.patient_id;
      if (req.query.status) filters.status = req.query.status;
      if (req.query.appointment_date) filters.appointment_date = req.query.appointment_date;
      
      const appointments = await AppointmentModel.findAll(filters);
      
      res.json({
        success: true,
        count: appointments.length,
        data: appointments
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Update appointment
  updateAppointment: async (req, res) => {
    try {
      const { id } = req.params;
      const updateData = req.body;
      
      // Validate required fields for update
      if (Object.keys(updateData).length === 0) {
        return res.status(400).json({
          success: false,
          message: 'No update data provided'
        });
      }

      // Check if appointment exists
      const existingAppointment = await AppointmentModel.findById(id);
      if (!existingAppointment) {
        return res.status(404).json({
          success: false,
          message: 'Appointment not found'
        });
      }

      // Check for time slot conflict if time is being updated
      if (updateData.appointment_date || updateData.appointment_time) {
        const date = updateData.appointment_date || existingAppointment.appointment_date;
        const time = updateData.appointment_time || existingAppointment.appointment_time;
        const doctor_id = updateData.doctor_id || existingAppointment.doctor_id;
        
        const conflictExists = await AppointmentModel.checkTimeConflict(doctor_id, date, time);
        if (conflictExists && conflictExists.appointment_id != id) {
          return res.status(409).json({
            success: false,
            message: 'Time slot already booked for this doctor'
          });
        }
      }
      
      const result = await AppointmentModel.update(id, updateData);
      
      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: 'Appointment not found'
        });
      }

      const updatedAppointment = await AppointmentModel.findById(id);

      res.json({
        success: true,
        message: 'Appointment updated successfully',
        data: updatedAppointment
      });
    } catch (error) {
      const statusCode = error.message.includes('Time slot') ? 409 : 
                        error.message.includes('not found') ? 404 : 500;
                        
      res.status(statusCode).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Delete appointment
  deleteAppointment: async (req, res) => {
    try {
      const { id } = req.params;
      
      const result = await AppointmentModel.delete(id);
      
      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: 'Appointment not found'
        });
      }

      res.json({
        success: true,
        message: 'Appointment deleted successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 500;
      
      res.status(statusCode).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  }
};

// Helper function to get patient ID from user ID
async function getPatientId(userId) {
  const PatientModel = require('../models/patientModel');
  const patient = await PatientModel.findByUserId(userId);
  return patient ? patient.patient_id : null;
}

module.exports = appointmentController;