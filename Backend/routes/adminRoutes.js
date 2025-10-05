const express = require('express');
const adminController = require('../controllers/adminController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/stats', authMiddleware, adminMiddleware, adminController.getSystemStats);
router.get('/activities', authMiddleware, adminMiddleware, adminController.getRecentActivities);
router.get('/appointments-status', authMiddleware, adminMiddleware, adminController.getAppointmentsByStatus);
router.get('/users-type', authMiddleware, adminMiddleware, adminController.getUsersByType);
router.get('/popular-specialties', authMiddleware, adminMiddleware, adminController.getPopularSpecialties);
router.get('/appointments-trend', authMiddleware, adminMiddleware, adminController.getAppointmentsTrend);

module.exports = router;