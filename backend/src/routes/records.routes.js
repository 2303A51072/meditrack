const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middleware/auth.middleware');
const { getMedicalRecords, createMedicalRecord } = require('../controllers/records.controller');
const router = express.Router();

router.use(authenticateToken);
router.get('/:patientId', authorizeRoles('doctor', 'admin', 'patient'), getMedicalRecords);
router.post('/:patientId', authorizeRoles('doctor', 'admin'), createMedicalRecord);

module.exports = router;
