const { Billing, Patient } = require('../models');

async function getBilling(req, res) {
  const patientId = req.params.patientId;
  const patient = await Patient.findByPk(patientId);
  if (!patient) {
    return res.status(404).json({ message: 'Patient not found' });
  }

  const invoices = await Billing.findAll({ where: { patientId: patient.id }, order: [['createdAt', 'DESC']] });
  return res.json(invoices);
}

async function createBilling(req, res) {
  const { appointmentId, patientId, amount, paymentMethod } = req.body;
  const patient = await Patient.findByPk(patientId);
  if (!patient) {
    return res.status(404).json({ message: 'Patient not found' });
  }

  const invoice = await Billing.create({
    appointmentId,
    patientId: patient.id,
    amount: amount || 0,
    paymentMethod,
    status: 'pending',
    invoiceNumber: `INV-${Date.now()}`,
  });

  return res.status(201).json(invoice);
}

module.exports = {
  getBilling,
  createBilling,
};
