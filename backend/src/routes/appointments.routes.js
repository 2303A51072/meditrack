const express = require('express');
const { authenticateToken } = require('../middleware/auth.middleware');
const { createAppointment, listAppointments, updateAppointmentStatus } = require('../controllers/appointments.controller');
const router = express.Router();

router.post('/', createAppointment);
router.get('/', listAppointments);
router.patch('/:id/status', authenticateToken, updateAppointmentStatus);

module.exports = router;
