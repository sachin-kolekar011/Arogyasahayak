// // Backend/routes/medicalRecordRoutes.js
// const express = require('express');
// const router = express.Router();
// const medicalRecordController = require('../controllers/medicalRecordController');

// // REMOVED AUTHENTICATION MIDDLEWARE
// router.post('/', medicalRecordController.createRecord);
// router.get('/patient/:patientId', medicalRecordController.getPatientRecords);
// router.get('/:recordId', medicalRecordController.getRecordById);
// router.put('/:recordId', medicalRecordController.updateRecord);
// router.delete('/:recordId', medicalRecordController.deleteRecord);

// module.exports = router;


// const express = require('express');
// const router = express.Router();
// const medicalRecordController = require('../controllers/medicalRecordController');
// const { authMiddleware, doctorMiddleware } = require('../middleware/authMiddleware');

// // Apply authentication middleware to all routes
// // router.use(authMiddleware);

// // Get patients for dropdown (doctor only)
// router.get('/patients', medicalRecordController.getDoctorPatients);

// // Medical record CRUD operations
// router.post('/',  medicalRecordController.createRecord);
// router.get('/patient/:patientId', medicalRecordController.getPatientRecords);
// router.get('/:recordId', medicalRecordController.getRecordById);
// router.put('/:recordId',  medicalRecordController.updateRecord);
// router.delete('/:recordId', medicalRecordController.deleteRecord);

// module.exports = router;




const express = require('express');
const router = express.Router();
const medicalRecordController = require('../controllers/medicalRecordController');
const { authMiddleware, doctorMiddleware } = require('../middleware/authMiddleware');

// Apply authentication middleware to all routes
// router.use(authMiddleware);

// Get patients for dropdown (doctor only)
router.get('/patients', medicalRecordController.getDoctorPatients);

// Get patient details with medical history
router.get('/patient-details/:patientId', medicalRecordController.getPatientDetails);

// Medical record CRUD operations
router.post('/', medicalRecordController.createRecord);
router.get('/patient/:patientId', medicalRecordController.getPatientRecords);
router.get('/:recordId', medicalRecordController.getRecordById);
router.put('/:recordId', medicalRecordController.updateRecord);
router.delete('/:recordId', medicalRecordController.deleteRecord);

module.exports = router;