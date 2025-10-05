const AmbulanceModel = require('../models/ambulanceModel');

const ambulanceController = {
  // Create ambulance service profile
  createAmbulance: async (req, res) => {
    try {
      const {
        user_id,
        driver_name,
        vehicle_number,
        vehicle_type,
        base_location,
        contact_number
      } = req.body;

      // Validate required fields
      if (!user_id || !driver_name || !vehicle_number) {
        return res.status(400).json({
          success: false,
          message: 'User ID, driver name, and vehicle number are required'
        });
      }

      // Check if ambulance profile already exists for this user
      const existingAmbulance = await AmbulanceModel.findByUserId(user_id);
      if (existingAmbulance) {
        return res.status(409).json({
          success: false,
          message: 'Ambulance profile already exists for this user'
        });
      }

      const result = await AmbulanceModel.create({
        user_id,
        driver_name,
        vehicle_number,
        vehicle_type,
        base_location,
        contact_number
      });

      res.status(201).json({
        success: true,
        message: 'Ambulance profile created successfully',
        ambulanceId: result.insertId
      });
    } catch (error) {
      console.error('Ambulance creation error:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get ambulance by ID
  getAmbulanceById: async (req, res) => {
    try {
      const ambulance = await AmbulanceModel.findById(req.params.id);
      
      if (!ambulance) {
        return res.status(404).json({
          success: false,
          message: 'Ambulance not found'
        });
      }
      
      res.json({
        success: true,
        data: ambulance
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get ambulance by user ID
  getAmbulanceByUserId: async (req, res) => {
    try {
      const ambulance = await AmbulanceModel.findByUserId(req.params.userId);
      
      if (!ambulance) {
        return res.status(404).json({
          success: false,
          message: 'Ambulance not found'
        });
      }
      
      res.json({
        success: true,
        data: ambulance
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get all ambulances
  getAllAmbulances: async (req, res) => {
    try {
      const filters = {};
      
      if (req.query.is_available !== undefined) filters.is_available = req.query.is_available;
      if (req.query.vehicle_type) filters.vehicle_type = req.query.vehicle_type;
      if (req.query.base_location) filters.base_location = req.query.base_location;
      
      const ambulances = await AmbulanceModel.findAll(filters);
      
      res.json({
        success: true,
        count: ambulances.length,
        data: ambulances
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Update ambulance
  updateAmbulance: async (req, res) => {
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
      
      const result = await AmbulanceModel.update(id, updateData);
      
      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: 'Ambulance not found'
        });
      }

      const updatedAmbulance = await AmbulanceModel.findById(id);

      res.json({
        success: true,
        message: 'Ambulance updated successfully',
        data: updatedAmbulance
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Find nearby ambulances
  getNearbyAmbulances: async (req, res) => {
    try {
      const { lat, lng, radius } = req.query;

      if (!lat || !lng) {
        return res.status(400).json({
          success: false,
          message: 'Latitude and longitude are required'
        });
      }

      const ambulances = await AmbulanceModel.findNearby(parseFloat(lat), parseFloat(lng), parseInt(radius) || 10);

      res.json({
        success: true,
        count: ambulances.length,
        data: ambulances
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Create emergency request
  createEmergencyRequest: async (req, res) => {
    try {
      const {
        emergency_type,
        patient_location_lat,
        patient_location_lng,
        patient_address,
        hospital_name,
        notes
      } = req.body;

      // Validate required fields
      if (!patient_location_lat || !patient_location_lng || !patient_address) {
        return res.status(400).json({
          success: false,
          message: 'Patient location and address are required'
        });
      }

      // Get patient ID from authenticated user
      const patient_id = await getPatientId(req.user.user_id);
      
      if (!patient_id) {
        return res.status(400).json({
          success: false,
          message: 'Patient profile not found'
        });
      }

      const result = await AmbulanceModel.createEmergencyRequest({
        patient_id,
        emergency_type: emergency_type || 'other',
        patient_location_lat,
        patient_location_lng,
        patient_address,
        hospital_name,
        notes
      });

      res.status(201).json({
        success: true,
        message: 'Emergency request created successfully',
        emergencyId: result.insertId
      });
    } catch (error) {
      console.error('Emergency request creation error:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Update emergency request
  updateEmergencyRequest: async (req, res) => {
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

      const result = await AmbulanceModel.updateEmergencyRequest(id, updateData);
      
      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: 'Emergency request not found'
        });
      }

      const updatedRequest = await AmbulanceModel.getEmergencyById(id);

      res.json({
        success: true,
        message: 'Emergency request updated successfully',
        data: updatedRequest
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get emergency request by ID
  getEmergencyRequestById: async (req, res) => {
    try {
      const emergency = await AmbulanceModel.getEmergencyById(req.params.id);
      
      if (!emergency) {
        return res.status(404).json({
          success: false,
          message: 'Emergency request not found'
        });
      }
      
      res.json({
        success: true,
        data: emergency
      });
    } catch (error) {
      res.status(500).json({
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

module.exports = ambulanceController;