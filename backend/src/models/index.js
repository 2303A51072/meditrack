const sequelize = require('../config/database');
const User = require('./user.model');
const Patient = require('./patient.model');
const Doctor = require('./doctor.model');
const Department = require('./department.model');
const Appointment = require('./appointment.model');
const Prescription = require('./prescription.model');
const MedicalRecord = require('./medicalRecord.model');
const Billing = require('./billing.model');

User.hasOne(Patient, { foreignKey: 'userId', onDelete: 'CASCADE' });
Patient.belongsTo(User, { foreignKey: 'userId' });

User.hasOne(Doctor, { foreignKey: 'userId', onDelete: 'CASCADE' });
Doctor.belongsTo(User, { foreignKey: 'userId' });

Department.hasMany(Doctor, { foreignKey: 'departmentId' });
Doctor.belongsTo(Department, { foreignKey: 'departmentId' });

Patient.hasMany(Appointment, { foreignKey: 'patientId', onDelete: 'CASCADE' });
Doctor.hasMany(Appointment, { foreignKey: 'doctorId', onDelete: 'CASCADE' });
Appointment.belongsTo(Patient, { foreignKey: 'patientId' });
Appointment.belongsTo(Doctor, { foreignKey: 'doctorId' });

Appointment.hasMany(Prescription, { foreignKey: 'appointmentId', onDelete: 'CASCADE' });
Prescription.belongsTo(Appointment, { foreignKey: 'appointmentId' });

Patient.hasMany(Prescription, { foreignKey: 'patientId', onDelete: 'CASCADE' });
Prescription.belongsTo(Patient, { foreignKey: 'patientId' });

Doctor.hasMany(Prescription, { foreignKey: 'doctorId', onDelete: 'CASCADE' });
Prescription.belongsTo(Doctor, { foreignKey: 'doctorId' });

Patient.hasMany(MedicalRecord, { foreignKey: 'patientId', onDelete: 'CASCADE' });
MedicalRecord.belongsTo(Patient, { foreignKey: 'patientId' });

Doctor.hasMany(MedicalRecord, { foreignKey: 'doctorId', onDelete: 'SET NULL' });
MedicalRecord.belongsTo(Doctor, { foreignKey: 'doctorId' });

Patient.hasMany(Billing, { foreignKey: 'patientId', onDelete: 'CASCADE' });
Billing.belongsTo(Patient, { foreignKey: 'patientId' });

Appointment.hasOne(Billing, { foreignKey: 'appointmentId' });
Billing.belongsTo(Appointment, { foreignKey: 'appointmentId' });

module.exports = {
  sequelize,
  User,
  Patient,
  Doctor,
  Department,
  Appointment,
  Prescription,
  MedicalRecord,
  Billing,
};
