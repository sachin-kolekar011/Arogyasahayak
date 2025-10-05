// Backend/controllers/notificationController.js
const notificationModel = require('../models/notificationModel');

const createNotification = async (userId, title, message) => {
  try {
    await notificationModel.create({
      userId,
      title,
      message
    });
  } catch (error) {
    console.error('Error creating notification:', error);
  }
};

module.exports = {
  createNotification
};