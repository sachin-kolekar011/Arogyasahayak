const { body, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

// Validation rules for user registration
const validateUserRegistration = [
  body('mobile_number')
    .isMobilePhone('any')
    .withMessage('Please provide a valid mobile number'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  body('full_name')
    .notEmpty()
    .withMessage('Full name is required'),
  handleValidationErrors
];

// Validation rules for appointment booking
const validateAppointmentBooking = [
  body('doctor_id')
    .isInt({ min: 1 })
    .withMessage('Please provide a valid doctor ID'),
  body('appointment_date')
    .isDate()
    .withMessage('Please provide a valid appointment date'),
  body('appointment_time')
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage('Please provide a valid appointment time'),
  body('appointment_type')
    .isIn(['video', 'audio', 'in_person', 'chat'])
    .withMessage('Please provide a valid appointment type'),
  handleValidationErrors
];

// Validation rules for pharmacy stock update
const validatePharmacyStock = [
  body('medicine_name')
    .notEmpty()
    .withMessage('Medicine name is required'),
  body('quantity')
    .isInt({ min: 0 })
    .withMessage('Quantity must be a non-negative integer'),
  body('price_per_unit')
    .isFloat({ min: 0 })
    .withMessage('Price per unit must be a non-negative number'),
  handleValidationErrors
];

module.exports = {
  validateUserRegistration,
  validateAppointmentBooking,
  validatePharmacyStock,
  handleValidationErrors
};