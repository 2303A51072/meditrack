const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middleware/auth.middleware');
const { listDoctors, doctorSchedule } = require('../controllers/doctors.controller');
const router = express.Router();

router.get('/', listDoctors);
router.get('/schedule', authenticateToken, authorizeRoles('doctor'), doctorSchedule);

module.exports = router;
