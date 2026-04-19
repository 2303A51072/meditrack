const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middleware/auth.middleware');
const { getPatientProfile, updatePatientProfile } = require('../controllers/patients.controller');
const router = express.Router();

router.use(authenticateToken);
router.get('/me', authorizeRoles('patient'), getPatientProfile);
router.patch('/me', authorizeRoles('patient'), updatePatientProfile);

module.exports = router;
