const PharmacyModel = require('../models/pharmacyModel');

const pharmacyController = {
  // Create pharmacy profile
  createPharmacy: async (req, res) => {
    try {
      const {
        user_id,
        pharmacy_name,
        license_number,
        owner_name,
        is_24x7,
        delivery_available,
        delivery_radius_km
      } = req.body;

      // Validate required fields
      if (!user_id || !pharmacy_name || !license_number) {
        return res.status(400).json({
          success: false,
          message: 'User ID, pharmacy name, and license number are required'
        });
      }

      // Check if pharmacy profile already exists for this user
      const existingPharmacy = await PharmacyModel.findByUserId(user_id);
      if (existingPharmacy) {
        return res.status(409).json({
          success: false,
          message: 'Pharmacy profile already exists for this user'
        });
      }

      const result = await PharmacyModel.create({
        user_id,
        pharmacy_name,
        license_number,
        owner_name,
        is_24x7,
        delivery_available,
        delivery_radius_km
      });

      res.status(201).json({
        success: true,
        message: 'Pharmacy profile created successfully',
        pharmacyId: result.insertId
      });
    } catch (error) {
      console.error('Pharmacy creation error:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get pharmacy by ID
  getPharmacyById: async (req, res) => {
    try {
      const pharmacy = await PharmacyModel.findById(req.params.id);
      
      if (!pharmacy) {
        return res.status(404).json({
          success: false,
          message: 'Pharmacy not found'
        });
      }
      
      res.json({
        success: true,
        data: pharmacy
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get pharmacy by user ID
  getPharmacyByUserId: async (req, res) => {
    try {
      const pharmacy = await PharmacyModel.findByUserId(req.params.userId);
      
      if (!pharmacy) {
        return res.status(404).json({
          success: false,
          message: 'Pharmacy not found'
        });
      }
      
      res.json({
        success: true,
        data: pharmacy
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get all pharmacies
  getAllPharmacies: async (req, res) => {
    try {
      const filters = {};
      
      if (req.query.village) filters.village = req.query.village;
      if (req.query.delivery_available !== undefined) filters.delivery_available = req.query.delivery_available;
      if (req.query.is_verified !== undefined) filters.is_verified = req.query.is_verified;
      
      const pharmacies = await PharmacyModel.findAll(filters);
      
      res.json({
        success: true,
        count: pharmacies.length,
        data: pharmacies
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Update pharmacy
  updatePharmacy: async (req, res) => {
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
      
      const result = await PharmacyModel.update(id, updateData);
      
      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: 'Pharmacy not found'
        });
      }

      const updatedPharmacy = await PharmacyModel.findById(id);

      res.json({
        success: true,
        message: 'Pharmacy updated successfully',
        data: updatedPharmacy
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get pharmacy stock
  getPharmacyStock: async (req, res) => {
    try {
      const { id } = req.params;
      
      const stock = await PharmacyModel.getStock(id);
      
      res.json({
        success: true,
        count: stock.length,
        data: stock
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Update pharmacy stock
  updatePharmacyStock: async (req, res) => {
    try {
      const { id } = req.params;
      const { medicine_name, quantity, price_per_unit, expiry_date } = req.body;

      if (!medicine_name || !quantity || !price_per_unit) {
        return res.status(400).json({
          success: false,
          message: 'Medicine name, quantity, and price per unit are required'
        });
      }

      const result = await PharmacyModel.updateStock(id, medicine_name, quantity, price_per_unit, expiry_date);

      res.json({
        success: true,
        message: 'Stock updated successfully',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Search medicines
  searchMedicines: async (req, res) => {
    try {
      const { medicine_name, lat, lng } = req.query;

      if (!medicine_name) {
        return res.status(400).json({
          success: false,
          message: 'Medicine name is required'
        });
      }

      const village = lat && lng ? { lat: parseFloat(lat), lng: parseFloat(lng) } : null;
      const medicines = await PharmacyModel.searchMedicines(medicine_name, village);

      res.json({
        success: true,
        count: medicines.length,
        data: medicines
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  }
};

module.exports = pharmacyController;