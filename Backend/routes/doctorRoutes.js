const express = require('express');
const doctorController = require('../controllers/doctorController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, doctorController.createDoctor);
router.get('/', doctorController.getAllDoctors);
router.get('/:id', doctorController.getDoctorById);
router.get('/user/:userId', authMiddleware, doctorController.getDoctorByUserId);
router.put('/:id', authMiddleware, doctorController.updateDoctor);
router.get('/:id/patients', authMiddleware, doctorController.getDoctorPatients);

module.exports = router;