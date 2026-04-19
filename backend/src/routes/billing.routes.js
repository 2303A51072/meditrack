const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middleware/auth.middleware');
const { getBilling, createBilling } = require('../controllers/billing.controller');
const router = express.Router();

router.use(authenticateToken);
router.get('/:patientId', authorizeRoles('admin', 'patient'), getBilling);
router.post('/', authorizeRoles('admin'), createBilling);

module.exports = router;
