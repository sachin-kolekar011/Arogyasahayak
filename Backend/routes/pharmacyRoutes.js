const express = require('express');
const pharmacyController = require('../controllers/pharmacyController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, pharmacyController.createPharmacy);
router.get('/', pharmacyController.getAllPharmacies);
router.get('/search', pharmacyController.searchMedicines);
router.get('/:id', pharmacyController.getPharmacyById);
router.get('/user/:userId', authMiddleware, pharmacyController.getPharmacyByUserId);
router.put('/:id', authMiddleware, pharmacyController.updatePharmacy);
router.get('/:id/stock', authMiddleware, pharmacyController.getPharmacyStock);
router.put('/:id/stock', authMiddleware, pharmacyController.updatePharmacyStock);

module.exports = router;