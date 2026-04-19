const { MedicalRecord, Patient, Doctor } = require('../models');

async function getMedicalRecords(req, res) {
  const patientId = req.params.patientId;
  const patient = await Patient.findByPk(patientId);
  if (!patient) {
    return res.status(404).json({ message: 'Patient not found' });
  }

  const records = await MedicalRecord.findAll({ where: { patientId: patient.id }, order: [['visitDate', 'DESC']] });
  return res.json(records);
}

async function createMedicalRecord(req, res) {
  const patientId = req.params.patientId;
  const { diagnosis, treatment, notes, visitDate } = req.body;
  const patient = await Patient.findByPk(patientId);
  if (!patient) {
    return res.status(404).json({ message: 'Patient not found' });
  }

  const doctor = await Doctor.findOne({ where: { userId: req.user.id } });
  const record = await MedicalRecord.create({
    patientId: patient.id,
    doctorId: doctor ? doctor.id : null,
    diagnosis,
    treatment,
    notes,
    visitDate: visitDate || new Date(),
  });

  return res.status(201).json(record);
}

module.exports = {
  getMedicalRecords,
  createMedicalRecord,
};
