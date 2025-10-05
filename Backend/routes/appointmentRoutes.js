// const express = require('express');
// const router = express.Router();
// const appointmentController = require('../controllers/appointmentController');

// // POST /api/appointments - Create new appointment
// router.post('/', appointmentController.createAppointment);

// // GET /api/appointments - Get all appointments
// router.get('/', appointmentController.getAppointments);

// // GET /api/appointments/:id - Get appointment by ID
// router.get('/:id', appointmentController.getAppointmentById);

// // PUT /api/appointments/:id - Update appointment
// router.put('/:id', appointmentController.updateAppointment);

// // DELETE /api/appointments/:id - Delete appointment
// router.delete('/:id', appointmentController.deleteAppointment);

// module.exports = router;








const express = require('express');
const appointmentController = require('../controllers/appointmentController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, appointmentController.createAppointment);
router.get('/', authMiddleware, appointmentController.getAppointments);
router.get('/:id', authMiddleware, appointmentController.getAppointmentById);
router.put('/:id', authMiddleware, appointmentController.updateAppointment);
router.delete('/:id', authMiddleware, appointmentController.deleteAppointment);

module.exports = router;
