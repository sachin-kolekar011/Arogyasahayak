const SamajSevikaModel = require('../models/samajSevikaModel');

const samajSevikaController = {
  // Create samaj sevika profile
  createSamajSevika: async (req, res) => {
    try {
      const {
        user_id,
        assigned_villages
      } = req.body;

      // Validate required fields
      if (!user_id) {
        return res.status(400).json({
          success: false,
          message: 'User ID is required'
        });
      }

      // Check if samaj sevika profile already exists for this user
      const existingSamajSevika = await SamajSevikaModel.findByUserId(user_id);
      if (existingSamajSevika) {
        return res.status(409).json({
          success: false,
          message: 'Samaj Sevika profile already exists for this user'
        });
      }

      const result = await SamajSevikaModel.create({
        user_id,
        assigned_villages
      });

      res.status(201).json({
        success: true,
        message: 'Samaj Sevika profile created successfully',
        samajSevikaId: result.insertId
      });
    } catch (error) {
      console.error('Samaj Sevika creation error:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get samaj sevika by ID
  getSamajSevikaById: async (req, res) => {
    try {
      const samajSevika = await SamajSevikaModel.findById(req.params.id);
      
      if (!samajSevika) {
        return res.status(404).json({
          success: false,
          message: 'Samaj Sevika not found'
        });
      }
      
      res.json({
        success: true,
        data: samajSevika
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get samaj sevika by user ID
  getSamajSevikaByUserId: async (req, res) => {
    try {
      const samajSevika = await SamajSevikaModel.findByUserId(req.params.userId);
      
      if (!samajSevika) {
        return res.status(404).json({
          success: false,
          message: 'Samaj Sevika not found'
        });
      }
      
      res.json({
        success: true,
        data: samajSevika
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get all samaj sevikas
  getAllSamajSevikas: async (req, res) => {
    try {
      const filters = {};
      
      if (req.query.village) filters.village = req.query.village;
      if (req.query.is_active !== undefined) filters.is_active = req.query.is_active;
      
      const samajSevikas = await SamajSevikaModel.findAll(filters);
      
      res.json({
        success: true,
        count: samajSevikas.length,
        data: samajSevikas
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Update samaj sevika
  updateSamajSevika: async (req, res) => {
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
      
      const result = await SamajSevikaModel.update(id, updateData);
      
      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: 'Samaj Sevika not found'
        });
      }

      const updatedSamajSevika = await SamajSevikaModel.findById(id);

      res.json({
        success: true,
        message: 'Samaj Sevika updated successfully',
        data: updatedSamajSevika
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get registered patients
  getRegisteredPatients: async (req, res) => {
    try {
      const { id } = req.params;
      
      const patients = await SamajSevikaModel.getRegisteredPatients(id);
      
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

  // Record visit
  recordVisit: async (req, res) => {
    try {
      const {
        patient_id,
        vitals_bp,
        vitals_heart_rate,
        vitals_temperature,
        vitals_blood_sugar,
        symptoms_observed,
        notes,
        follow_up_required
      } = req.body;

      // Validate required fields
      if (!patient_id) {
        return res.status(400).json({
          success: false,
          message: 'Patient ID is required'
        });
      }

      const samaj_sevika_id = await getSamajSevikaId(req.user.user_id);

      if (!samaj_sevika_id) {
        return res.status(400).json({
          success: false,
          message: 'Samaj Sevika ID is required'
        });
      }

      const result = await SamajSevikaModel.recordVisit({
        samaj_sevika_id,
        patient_id,
        vitals_bp,
        vitals_heart_rate,
        vitals_temperature,
        vitals_blood_sugar,
        symptoms_observed,
        notes,
        follow_up_required
      });

      res.status(201).json({
        success: true,
        message: 'Visit recorded successfully',
        visitId: result.insertId
      });
    } catch (error) {
      console.error('Visit recording error:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get visits
  getVisits: async (req, res) => {
    try {
      const { id } = req.params;
      const filters = {};
      
      if (req.query.visit_date) filters.visit_date = req.query.visit_date;
      
      const visits = await SamajSevikaModel.getVisits(id, filters);
      
      res.json({
        success: true,
        count: visits.length,
        data: visits
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get unsynced visits
  getUnsyncedVisits: async (req, res) => {
    try {
      const samaj_sevika_id = await getSamajSevikaId(req.user.user_id);

      if (!samaj_sevika_id) {
        return res.status(400).json({
          success: false,
          message: 'Samaj Sevika profile not found'
        });
      }

      const visits = await SamajSevikaModel.getUnsyncedVisits(samaj_sevika_id);

      res.json({
        success: true,
        count: visits.length,
        data: visits
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Mark visits as synced
  markVisitsAsSynced: async (req, res) => {
    try {
      const { visit_ids } = req.body;

      if (!visit_ids || !Array.isArray(visit_ids) || visit_ids.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Visit IDs array is required'
        });
      }

      const result = await SamajSevikaModel.markVisitsAsSynced(visit_ids);

      res.json({
        success: true,
        message: 'Visits marked as synced successfully',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  }
};

// Helper function to get samaj sevika ID from user ID
async function getSamajSevikaId(userId) {
  const samajSevika = await SamajSevikaModel.findByUserId(userId);
  return samajSevika ? samajSevika.samaj_sevika_id : null;
}

module.exports = samajSevikaController;