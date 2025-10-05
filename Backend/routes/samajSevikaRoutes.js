const express = require('express');
const samajSevikaController = require('../controllers/samajSevikaController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, samajSevikaController.createSamajSevika);
router.get('/', authMiddleware, samajSevikaController.getAllSamajSevikas);
router.get('/:id', authMiddleware, samajSevikaController.getSamajSevikaById);
router.get('/user/:userId', authMiddleware, samajSevikaController.getSamajSevikaByUserId);
router.put('/:id', authMiddleware, samajSevikaController.updateSamajSevika);
router.get('/:id/patients', authMiddleware, samajSevikaController.getRegisteredPatients);
router.post('/visits', authMiddleware, samajSevikaController.recordVisit);
router.get('/:id/visits', authMiddleware, samajSevikaController.getVisits);
router.get('/visits/unsynced', authMiddleware, samajSevikaController.getUnsyncedVisits);
router.post('/visits/sync', authMiddleware, samajSevikaController.markVisitsAsSynced);

module.exports = router;