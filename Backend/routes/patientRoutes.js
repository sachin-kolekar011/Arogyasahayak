const express = require('express');
const patientController = require('../controllers/patientController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, patientController.createPatient);
router.get('/', authMiddleware, patientController.getAllPatients);
router.get('/:id', authMiddleware, patientController.getPatientById);
router.get('/user/:userId', authMiddleware, patientController.getPatientByUserId);
router.put('/:id', authMiddleware, patientController.updatePatient);
router.get('/:id/doctors', authMiddleware, patientController.getPatientDoctors);

module.exports = router;