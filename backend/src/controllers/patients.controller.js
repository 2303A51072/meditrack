const { Patient, User, Appointment, MedicalRecord, Billing } = require('../models');

async function getPatientProfile(req, res) {
  const patient = await Patient.findOne({
    where: { userId: req.user.id },
    include: [{ model: User, attributes: ['id', 'name', 'email'] }],
  });

  if (!patient) {
    return res.status(404).json({ message: 'Patient profile not found' });
  }

  const appointments = await Appointment.findAll({ where: { patientId: patient.id }, order: [['datetime', 'ASC']] });
  const records = await MedicalRecord.findAll({ where: { patientId: patient.id }, order: [['visitDate', 'DESC']] });
  const invoices = await Billing.findAll({ where: { patientId: patient.id }, order: [['createdAt', 'DESC']] });

  return res.json({ patient, appointments, records, invoices });
}

async function updatePatientProfile(req, res) {
  const patient = await Patient.findOne({ where: { userId: req.user.id } });
  if (!patient) {
    return res.status(404).json({ message: 'Patient profile not found' });
  }

  const { dob, gender, phone, address, insurance, medicalHistory } = req.body;
  await patient.update({ dob, gender, phone, address, insurance, medicalHistory });
  return res.json(patient);
}

module.exports = {
  getPatientProfile,
  updatePatientProfile,
};
