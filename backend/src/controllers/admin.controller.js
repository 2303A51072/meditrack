const { User, Doctor, Patient, Appointment, Billing } = require('../models');

async function getAnalytics(req, res) {
  const patientCount = await Patient.count();
  const doctorCount = await Doctor.count();
  const appointmentCount = await Appointment.count();
  const billingTotal = await Billing.sum('amount');
  const paidCount = await Billing.count({ where: { status: 'paid' } });

  return res.json({
    patientCount,
    doctorCount,
    appointmentCount,
    billingTotal: billingTotal || 0,
    paidCount,
  });
}

async function getPatients(req, res) {
  const patients = await Patient.findAll({
    include: [{ model: User, attributes: ['id', 'name', 'email'] }],
    order: [['createdAt', 'DESC']],
  });

  return res.json(patients);
}

async function getAppointments(req, res) {
  const appointments = await Appointment.findAll({
    include: [
      {
        model: Patient,
        attributes: ['id', 'phone'],
        include: [{ model: User, attributes: ['id', 'name', 'email'] }],
      },
      {
        model: Doctor,
        attributes: ['id', 'specialty', 'status'],
        include: [
          { model: User, attributes: ['id', 'name', 'email'] },
        ],
      },
    ],
    order: [['datetime', 'ASC']],
  });

  return res.json(appointments);
}

module.exports = {
  getAnalytics,
  getPatients,
  getAppointments,
};
