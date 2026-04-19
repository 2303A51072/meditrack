const bcrypt = require('bcryptjs');
const { Appointment, Doctor, Patient, User, Department } = require('../models');
const { sendSms } = require('../services/sms.service');

async function findOrCreatePublicPatient({ patientName, patientEmail, phone }) {
  if (!patientName || !patientEmail) {
    throw new Error('Patient name and email are required');
  }

  let user = await User.findOne({ where: { email: patientEmail } });
  if (!user) {
    user = await User.create({
      name: patientName,
      email: patientEmail,
      passwordHash: bcrypt.hashSync(process.env.GUEST_PASSWORD || 'Guest123!', 10),
      role: 'patient',
      status: 'active',
    });
  } else if (user.name !== patientName) {
    user.name = patientName;
    await user.save();
  }

  let patient = await Patient.findOne({ where: { userId: user.id } });
  if (!patient) {
    patient = await Patient.create({ userId: user.id, phone });
  } else if (phone && !patient.phone) {
    patient.phone = phone;
    await patient.save();
  }

  return patient;
}

async function createAppointment(req, res) {
  const { doctorId, datetime, reason, patientName, patientEmail, phone } = req.body;
  if (!doctorId || !datetime || !patientName || !patientEmail) {
    return res.status(400).json({ message: 'Doctor, datetime, patient name, and patient email are required' });
  }

  const appointmentTime = new Date(datetime);
  if (Number.isNaN(appointmentTime.getTime())) {
    return res.status(400).json({ message: 'Invalid appointment datetime' });
  }

  if (appointmentTime < new Date()) {
    return res.status(400).json({ message: 'Appointment must be scheduled for a future date and time' });
  }

  const doctor = await Doctor.findByPk(doctorId, {
    include: [{ model: User, attributes: ['name'] }],
  });
  if (!doctor) {
    return res.status(404).json({ message: 'Doctor not found' });
  }

  let patient;
  try {
    if (req.user) {
      patient = await Patient.findOne({ where: { userId: req.user.id } });
      if (!patient) {
        patient = await findOrCreatePublicPatient({ patientName, patientEmail, phone });
      } else if (phone && !patient.phone) {
        patient.phone = phone;
        await patient.save();
      }
    } else {
      patient = await findOrCreatePublicPatient({ patientName, patientEmail, phone });
    }
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }

  const appointment = await Appointment.create({
    patientId: patient.id,
    doctorId,
    datetime,
    reason,
    status: 'pending',
  });

  const appointmentWithDetails = await Appointment.findByPk(appointment.id, {
    include: [
      {
        model: Patient,
        attributes: ['id', 'phone'],
        include: [{ model: User, attributes: ['id', 'name', 'email'] }],
      },
      {
        model: Doctor,
        attributes: ['id', 'specialty', 'status', 'patients', 'schedule'],
        include: [
          { model: User, attributes: ['id', 'name', 'email'] },
          { model: Department, attributes: ['id', 'name'] },
        ],
      },
    ],
  });

  const recipientPhone = patient.phone || phone;
  if (recipientPhone) {
    const appointmentTime = new Date(datetime).toLocaleString();
    const doctorName = doctor.User?.name || `Doctor #${doctorId}`;
    const message = `Your appointment with ${doctorName} is booked for ${appointmentTime}. Reason: ${reason || 'General consultation'}. Status: pending.`;

    try {
      const smsResult = await sendSms(recipientPhone, message);
      if (!smsResult.sent) {
        console.warn('Appointment SMS was not sent:', smsResult.reason || 'unknown reason');
      }
    } catch (smsError) {
      console.error('Failed to send appointment SMS:', smsError.message || smsError);
    }
  } else {
    console.log('Appointment created but no phone number was available for SMS notification.');
  }

  return res.status(201).json(appointmentWithDetails);
}

async function listAppointments(req, res) {
  const appointments = await Appointment.findAll({
    include: [
      {
        model: Patient,
        attributes: ['id', 'phone'],
        include: [{ model: User, attributes: ['id', 'name', 'email'] }],
      },
      {
        model: Doctor,
        attributes: ['id', 'specialty', 'status', 'patients', 'schedule'],
        include: [
          { model: User, attributes: ['id', 'name', 'email'] },
          { model: Department, attributes: ['id', 'name'] },
        ],
      },
    ],
    order: [['datetime', 'ASC']],
  });

  return res.json(appointments);
}

async function updateAppointmentStatus(req, res) {
  const { id } = req.params;
  const { status } = req.body;
  const appointment = await Appointment.findByPk(id);
  if (!appointment) {
    return res.status(404).json({ message: 'Appointment not found' });
  }

  if (!['pending', 'confirmed', 'completed', 'canceled'].includes(status)) {
    return res.status(400).json({ message: 'Invalid appointment status' });
  }

  appointment.status = status;
  await appointment.save();
  return res.json(appointment);
}

module.exports = {
  createAppointment,
  listAppointments,
  updateAppointmentStatus,
};
