const { Department } = require('../models');

async function listDepartments(req, res) {
  const departments = await Department.findAll({ order: [['name', 'ASC']] });
  return res.json(departments);
}

async function createDepartment(req, res) {
  const { name, description } = req.body;
  if (!name) {
    return res.status(400).json({ message: 'Department name is required' });
  }

  const department = await Department.create({ name, description });
  return res.status(201).json(department);
}

module.exports = {
  listDepartments,
  createDepartment,
};
