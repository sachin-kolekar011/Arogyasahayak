const PatientModel = require('../models/patientModel');

const patientController = {
  // Create patient profile
  createPatient: async (req, res) => {
    try {
      const {
        user_id,
        blood_group,
        emergency_contact_name,
        emergency_contact_number,
        known_allergies,
        chronic_conditions,
        height_cm,
        weight_kg
      } = req.body;

      // Validate required fields
      if (!user_id) {
        return res.status(400).json({
          success: false,
          message: 'User ID is required'
        });
      }

      // Check if patient profile already exists for this user
      const existingPatient = await PatientModel.findByUserId(user_id);
      if (existingPatient) {
        return res.status(409).json({
          success: false,
          message: 'Patient profile already exists for this user'
        });
      }

      const result = await PatientModel.create({
        user_id,
        blood_group,
        emergency_contact_name,
        emergency_contact_number,
        known_allergies,
        chronic_conditions,
        height_cm,
        weight_kg,
        registered_by_samajsevika_id: req.body.registered_by_samajsevika_id || null
      });

      res.status(201).json({
        success: true,
        message: 'Patient profile created successfully',
        patientId: result.insertId
      });
    } catch (error) {
      console.error('Patient creation error:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get patient by ID
  getPatientById: async (req, res) => {
    try {
      const patient = await PatientModel.findById(req.params.id);
      
      if (!patient) {
        return res.status(404).json({
          success: false,
          message: 'Patient not found'
        });
      }
      
      res.json({
        success: true,
        data: patient
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get patient by user ID
  getPatientByUserId: async (req, res) => {
    try {
      const patient = await PatientModel.findByUserId(req.params.userId);
      
      if (!patient) {
        return res.status(404).json({
          success: false,
          message: 'Patient not found'
        });
      }
      
      res.json({
        success: true,
        data: patient
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get all patients
  getAllPatients: async (req, res) => {
    try {
      const filters = {};
      
      if (req.query.village) filters.village = req.query.village;
      if (req.query.blood_group) filters.blood_group = req.query.blood_group;
      
      const patients = await PatientModel.findAll(filters);
      
      res.json({
        success: true,
        count: patients.length,
        data: patients
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Update patient
  updatePatient: async (req, res) => {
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
      
      const result = await PatientModel.update(id, updateData);
      
      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: 'Patient not found'
        });
      }

      const updatedPatient = await PatientModel.findById(id);

      res.json({
        success: true,
        message: 'Patient updated successfully',
        data: updatedPatient
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get patient's doctors
  getPatientDoctors: async (req, res) => {
    try {
      const { id } = req.params;
      
      const doctors = await PatientModel.getDoctors(id);
      
      res.json({
        success: true,
        count: doctors.length,
        data: doctors
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  }
};

module.exports = patientController;