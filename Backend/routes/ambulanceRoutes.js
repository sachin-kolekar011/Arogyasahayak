const express = require('express');
const ambulanceController = require('../controllers/ambulanceController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, ambulanceController.createAmbulance);
router.get('/', ambulanceController.getAllAmbulances);
router.get('/nearby', ambulanceController.getNearbyAmbulances);
router.get('/:id', ambulanceController.getAmbulanceById);
router.get('/user/:userId', authMiddleware, ambulanceController.getAmbulanceByUserId);
router.put('/:id', authMiddleware, ambulanceController.updateAmbulance);
router.post('/emergency', authMiddleware, ambulanceController.createEmergencyRequest);
router.put('/emergency/:id', authMiddleware, ambulanceController.updateEmergencyRequest);
router.get('/emergency/:id', authMiddleware, ambulanceController.getEmergencyRequestById);

module.exports = router;