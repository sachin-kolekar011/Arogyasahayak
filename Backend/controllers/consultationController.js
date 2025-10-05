const ConsultationModel = require('../models/consultationModel');

const consultationController = {
  // Create consultation
  createConsultation: async (req, res) => {
    try {
      const {
        appointment_id,
        symptoms_described,
        doctor_observations,
        diagnosis,
        follow_up_required,
        follow_up_date,
        consultation_notes
      } = req.body;

      // Validate required fields
      if (!appointment_id) {
        return res.status(400).json({
          success: false,
          message: 'Appointment ID is required'
        });
      }

      // Check if consultation already exists for this appointment
      const existingConsultation = await ConsultationModel.findByAppointmentId(appointment_id);
      if (existingConsultation) {
        return res.status(409).json({
          success: false,
          message: 'Consultation already exists for this appointment'
        });
      }

      // In real app, get doctor_id from authenticated user
      const doctor_id = req.user.user_type === 'doctor' ? await getDoctorId(req.user.user_id) : null;

      if (!doctor_id) {
        return res.status(400).json({
          success: false,
          message: 'Doctor ID is required'
        });
      }

      // Get patient_id from appointment
      const AppointmentModel = require('../models/appointmentModel');
      const appointment = await AppointmentModel.findById(appointment_id);
      if (!appointment) {
        return res.status(404).json({
          success: false,
          message: 'Appointment not found'
        });
      }

      const result = await ConsultationModel.create({
        appointment_id,
        doctor_id,
        patient_id: appointment.patient_id,
        symptoms_described,
        doctor_observations,
        diagnosis,
        follow_up_required,
        follow_up_date,
        consultation_notes
      });

      res.status(201).json({
        success: true,
        message: 'Consultation recorded successfully',
        consultationId: result.insertId
      });
    } catch (error) {
      console.error('Consultation creation error:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get consultation by ID
  getConsultationById: async (req, res) => {
    try {
      const consultation = await ConsultationModel.findById(req.params.id);
      
      if (!consultation) {
        return res.status(404).json({
          success: false,
          message: 'Consultation not found'
        });
      }
      
      res.json({
        success: true,
        data: consultation
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get consultations by appointment ID
  getConsultationByAppointmentId: async (req, res) => {
    try {
      const consultation = await ConsultationModel.findByAppointmentId(req.params.appointmentId);
      
      if (!consultation) {
        return res.status(404).json({
          success: false,
          message: 'Consultation not found for this appointment'
        });
      }
      
      res.json({
        success: true,
        data: consultation
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get all consultations with filters
  getConsultations: async (req, res) => {
    try {
      const filters = {};
      
      if (req.query.doctor_id) filters.doctor_id = req.query.doctor_id;
      if (req.query.patient_id) filters.patient_id = req.query.patient_id;
      
      const consultations = await ConsultationModel.findAll(filters);
      
      res.json({
        success: true,
        count: consultations.length,
        data: consultations
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Update consultation
  updateConsultation: async (req, res) => {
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

      // Check if consultation exists
      const existingConsultation = await ConsultationModel.findById(id);
      if (!existingConsultation) {
        return res.status(404).json({
          success: false,
          message: 'Consultation not found'
        });
      }
      
      const result = await ConsultationModel.update(id, updateData);
      
      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: 'Consultation not found'
        });
      }

      const updatedConsultation = await ConsultationModel.findById(id);

      res.json({
        success: true,
        message: 'Consultation updated successfully',
        data: updatedConsultation
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get consultations by doctor
  getConsultationsByDoctor: async (req, res) => {
    try {
      const doctor_id = await getDoctorId(req.user.user_id);
      
      if (!doctor_id) {
        return res.status(400).json({
          success: false,
          message: 'Doctor profile not found'
        });
      }

      const consultations = await ConsultationModel.findByDoctorId(doctor_id);
      
      res.json({
        success: true,
        count: consultations.length,
        data: consultations
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get consultations by patient
  getConsultationsByPatient: async (req, res) => {
    try {
      const patient_id = await getPatientId(req.user.user_id);
      
      if (!patient_id) {
        return res.status(400).json({
          success: false,
          message: 'Patient profile not found'
        });
      }

      const consultations = await ConsultationModel.findByPatientId(patient_id);
      
      res.json({
        success: true,
        count: consultations.length,
        data: consultations
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  }
};

// Helper function to get doctor ID from user ID
async function getDoctorId(userId) {
  const DoctorModel = require('../models/doctorModel');
  const doctor = await DoctorModel.findByUserId(userId);
  return doctor ? doctor.doctor_id : null;
}

// Helper function to get patient ID from user ID
async function getPatientId(userId) {
  const PatientModel = require('../models/patientModel');
  const patient = await PatientModel.findByUserId(userId);
  return patient ? patient.patient_id : null;
}

module.exports = consultationController;