const express = require('express');
const userController = require('../controllers/userController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/profile', authMiddleware, userController.getUserProfile);
router.put('/profile/:id', authMiddleware, userController.updateUserProfile);
router.get('/', authMiddleware, adminMiddleware, userController.getAllUsers);

module.exports = router;