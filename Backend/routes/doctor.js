const express = require('express');
const doctorController = require('../controllers/doctorControllerN');
// const { authMiddleware } = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');

const router = express.Router();

// Create doctor profile
router.post('/',  doctorController.createDoctor);

// Get doctor profile by user ID (for doctor's own view)
router.get('/user/:userId', doctorController.getDoctorProfile);

// Get doctor profile by ID (for patient view)
router.get('/:doctorId', doctorController.getDoctorProfileForPatient);

// Update doctor profile
router.put('/:doctorId',  doctorController.updateDoctor);

// Get all doctors (for patient search/browsing)
router.get('/', doctorController.getAllDoctors);

// Search doctors
router.get('/search/all', doctorController.searchDoctors);

// Upload doctor photo
router.post('/:doctorId/photo',  upload.single('photo'), doctorController.uploadPhoto);

module.exports = router;