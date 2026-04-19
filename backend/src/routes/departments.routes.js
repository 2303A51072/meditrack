const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middleware/auth.middleware');
const { listDepartments, createDepartment } = require('../controllers/departments.controller');
const router = express.Router();

router.get('/', listDepartments);
router.post('/', authenticateToken, authorizeRoles('admin'), createDepartment);

module.exports = router;
