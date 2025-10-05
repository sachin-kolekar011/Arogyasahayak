const UserModel = require('../models/userModel');

const userController = {
  // Get user profile
  getUserProfile: async (req, res) => {
    try {
      const user = await UserModel.findById(req.user.user_id);
      
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }
      
      res.json({
        success: true,
        data: user
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Update user profile
  updateUserProfile: async (req, res) => {
    try {
      const { id } = req.params;
      const updateData = req.body;
      
      // Validate that the user is updating their own profile
      if (parseInt(id) !== req.user.user_id) {
        return res.status(403).json({
          success: false,
          message: 'Access denied. You can only update your own profile.'
        });
      }

      // Validate required fields for update
      if (Object.keys(updateData).length === 0) {
        return res.status(400).json({
          success: false,
          message: 'No update data provided'
        });
      }
      
      const result = await UserModel.update(id, updateData);
      
      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      const updatedUser = await UserModel.findById(id);

      res.json({
        success: true,
        message: 'Profile updated successfully',
        data: updatedUser
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  },

  // Get all users (admin only)
  getAllUsers: async (req, res) => {
    try {
      const filters = {};
      
      if (req.query.user_type) filters.user_type = req.query.user_type;
      if (req.query.village) filters.village = req.query.village;
      
      const users = await UserModel.findAll(filters);
      
      res.json({
        success: true,
        count: users.length,
        data: users
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || 'Internal server error'
      });
    }
  }
};

module.exports = userController;