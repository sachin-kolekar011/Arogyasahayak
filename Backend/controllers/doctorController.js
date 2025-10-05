const DoctorModel = require('../models/doctorModel');
const UserModel = require('../models/userModel');

const doctorController = {
  // Create doctor profile
  createDoctor: async (req, res) => {
    try {
      const {
        user_id,
        specialization,
        qualification,
        license_number,
        years_of_experience,
        consultation_fee,
        available_slots
      } = req.body;

      // Validate required fields
      if (!user_id || !specialization || !qualification || !license_number) {
        return res.status(400).json({
          success: false,
          message: 'User ID, specialization, qualification, and license number are required'
        });
      }

      // Check if user exists
      const user = await UserModel.findById(user_id);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      // Check if doctor profile already exists for this user
      const existingDoctor = await DoctorModel.findByUserId(user_id);
      if (existingDoctor) {
        return res.status(409).json({
          success: false,
          message: 'Doctor profile already exists for this user'
        });
      }

      const result = await DoctorModel.create({
        user_id,
        specialization,
        qualification,
        license_number,
        years_of_experience,
        consultation_fee,
        available_slots
      });

      res.status(201).json({
        success: true,
        message: 'Doctor profile created successfully',
        doctorId: result.insertId
      });
    } catch (error) {
      console.error('Doctor creation error:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get doctor by ID
  getDoctorById: async (req, res) => {
    try {
      const doctor = await DoctorModel.findById(req.params.id);
      
      if (!doctor) {
        return res.status(404).json({
          success: false,
          message: 'Doctor not found'
        });
      }
      
      res.json({
        success: true,
        data: doctor
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get doctor by user ID
  getDoctorByUserId: async (req, res) => {
    try {
      const doctor = await DoctorModel.findByUserId(req.params.userId);
      
      if (!doctor) {
        return res.status(404).json({
          success: false,
          message: 'Doctor not found'
        });
      }
      
      res.json({
        success: true,
        data: doctor
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get all doctors
  getAllDoctors: async (req, res) => {
    try {
      const filters = {};
      
      if (req.query.specialization) filters.specialization = req.query.specialization;
      if (req.query.is_available !== undefined) filters.is_available = req.query.is_available;
      if (req.query.village) filters.village = req.query.village;
      
      const doctors = await DoctorModel.findAll(filters);
      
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
  },

  // Update doctor
  updateDoctor: async (req, res) => {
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
      
      const result = await DoctorModel.update(id, updateData);
      
      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: 'Doctor not found'
        });
      }

      const updatedDoctor = await DoctorModel.findById(id);

      res.json({
        success: true,
        message: 'Doctor updated successfully',
        data: updatedDoctor
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get doctor's patients
  getDoctorPatients: async (req, res) => {
    try {
      const { id } = req.params;
      
      const patients = await DoctorModel.getPatients(id);
      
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
  }
};

module.exports = doctorController;