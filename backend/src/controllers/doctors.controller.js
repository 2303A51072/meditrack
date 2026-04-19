const { Doctor, Department, User, Appointment } = require('../models');

async function listDoctors(req, res) {
  const doctors = await Doctor.findAll({
    include: [
      { model: User, attributes: ['id', 'name', 'email'] },
      { model: Department, attributes: ['id', 'name'] },
    ],
    order: [['id', 'ASC']],
  });

  const mappedDoctors = doctors.map((doctor) => {
    const data = doctor.toJSON();
    return {
      ...data,
      name: doctor.User?.name || data.name,
      email: doctor.User?.email,
      department: doctor.Department?.name || null,
      bio: data.bio || 'Experienced specialist providing patient-centered care.',
      schedule: data.schedule || [],
      licenseNumber: data.licenseNumber || 'Not assigned',
      status: data.status || 'Available',
      patients: data.patients ?? 0,
    };
  });

  return res.json(mappedDoctors);
}

async function doctorSchedule(req, res) {
  const doctor = await Doctor.findOne({ where: { userId: req.user.id } });
  if (!doctor) {
    return res.status(404).json({ message: 'Doctor profile not found' });
  }

  const appointments = await Appointment.findAll({
    where: { doctorId: doctor.id },
    order: [['datetime', 'ASC']],
  });

  return res.json({ doctor, appointments });
}

module.exports = {
  listDoctors,
  doctorSchedule,
};
