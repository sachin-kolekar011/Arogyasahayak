const express = require('express');
const consultationController = require('../controllers/consultationController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, consultationController.createConsultation);
router.get('/', authMiddleware, consultationController.getConsultations);
router.get('/:id', authMiddleware, consultationController.getConsultationById);
router.get('/appointment/:appointmentId', authMiddleware, consultationController.getConsultationByAppointmentId);
router.put('/:id', authMiddleware, consultationController.updateConsultation);
router.get('/doctor/my-consultations', authMiddleware, consultationController.getConsultationsByDoctor);
router.get('/patient/my-consultations', authMiddleware, consultationController.getConsultationsByPatient);

module.exports = router;