const AdminModel = require('../models/adminModel');

const adminController = {
  // Get system statistics
  getSystemStats: async (req, res) => {
    try {
      const stats = await AdminModel.getSystemStats();
      
      res.json({
        success: true,
        data: stats
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get recent activities
  getRecentActivities: async (req, res) => {
    try {
      const limit = req.query.limit || 10;
      const activities = await AdminModel.getRecentActivities(parseInt(limit));
      
      res.json({
        success: true,
        count: activities.length,
        data: activities
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get appointments by status
  getAppointmentsByStatus: async (req, res) => {
    try {
      const appointments = await AdminModel.getAppointmentsByStatus();
      
      res.json({
        success: true,
        data: appointments
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get users by type
  getUsersByType: async (req, res) => {
    try {
      const users = await AdminModel.getUsersByType();
      
      res.json({
        success: true,
        data: users
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get popular specialties
  getPopularSpecialties: async (req, res) => {
    try {
      const specialties = await AdminModel.getPopularSpecialties();
      
      res.json({
        success: true,
        data: specialties
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get appointments trend
  getAppointmentsTrend: async (req, res) => {
    try {
      const trend = await AdminModel.getAppointmentsTrend();
      
      res.json({
        success: true,
        data: trend
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  }
};

module.exports = adminController;