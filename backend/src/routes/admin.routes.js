const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middleware/auth.middleware');
const { getAnalytics, getPatients, getAppointments } = require('../controllers/admin.controller');
const router = express.Router();

router.use(authenticateToken, authorizeRoles('admin'));
router.get('/analytics', getAnalytics);
router.get('/patients', getPatients);
router.get('/appointments', getAppointments);

module.exports = router;
