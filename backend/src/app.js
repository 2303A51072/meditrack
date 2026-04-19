require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const { sequelize, User, Department } = require('./models');

const authRoutes = require('./routes/auth.routes');
const appointmentRoutes = require('./routes/appointments.routes');
const doctorRoutes = require('./routes/doctors.routes');
const patientRoutes = require('./routes/patients.routes');
const recordRoutes = require('./routes/records.routes');
const billingRoutes = require('./routes/billing.routes');
const departmentRoutes = require('./routes/departments.routes');
const adminRoutes = require('./routes/admin.routes');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/medical-records', recordRoutes);
app.use('/api/billing', billingRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/admin', adminRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Meditrack backend running' });
});

async function seedInitialData() {
  const [admin] = await User.findOrCreate({
    where: { email: process.env.ADMIN_EMAIL || 'admin@meditrack.com' },
    defaults: {
      name: 'Admin',
      passwordHash: bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'Admin123!', 10),
      role: 'admin',
      status: 'active',
    },
  });

  const [generalMedicine] = await Department.findOrCreate({
    where: { name: 'General Medicine' },
    defaults: { description: 'General health services and consultations' },
  });
  const [pediatrics] = await Department.findOrCreate({
    where: { name: 'Pediatrics' },
    defaults: { description: 'Child health and pediatric care' },
  });
  const [orthopedics] = await Department.findOrCreate({
    where: { name: 'Orthopedics' },
    defaults: { description: 'Bone, joint, and musculoskeletal care' },
  });

  const [doctor1] = await User.findOrCreate({
    where: { email: 'maya.patel@meditrack.com' },
    defaults: {
      name: 'Dr. Maya Patel',
      passwordHash: bcrypt.hashSync('Doctor123!', 10),
      role: 'doctor',
      status: 'active',
    },
  });

  const [doctor2] = await User.findOrCreate({
    where: { email: 'aaron.lee@meditrack.com' },
    defaults: {
      name: 'Dr. Aaron Lee',
      passwordHash: bcrypt.hashSync('Doctor123!', 10),
      role: 'doctor',
      status: 'active',
    },
  });

  const [doctor3] = await User.findOrCreate({
    where: { email: 'nina.romero@meditrack.com' },
    defaults: {
      name: 'Dr. Nina Romero',
      passwordHash: bcrypt.hashSync('Doctor123!', 10),
      role: 'doctor',
      status: 'active',
    },
  });

  const Doctor = require('./models').Doctor;

  await Doctor.findOrCreate({
    where: { userId: doctor1.id },
    defaults: {
      departmentId: generalMedicine.id,
      specialty: 'Cardiology',
      status: 'Available',
      patients: 42,
      schedule: ['09:00 AM', '11:00 AM', '02:00 PM'],
      bio: 'Cardiologist with 12 years of experience managing complex heart conditions.',
    },
  });

  await Doctor.findOrCreate({
    where: { userId: doctor2.id },
    defaults: {
      departmentId: orthopedics.id,
      specialty: 'Orthopedics',
      status: 'In Surgery',
      patients: 37,
      schedule: ['08:30 AM', '10:45 AM', '03:00 PM'],
      bio: 'Experienced orthopedic surgeon focused on joint replacement and sports injuries.',
    },
  });

  await Doctor.findOrCreate({
    where: { userId: doctor3.id },
    defaults: {
      departmentId: pediatrics.id,
      specialty: 'Pediatrics',
      status: 'Available',
      patients: 29,
      schedule: ['09:15 AM', '12:00 PM', '04:00 PM'],
      bio: 'Pediatric specialist dedicated to child wellness and family care.',
    },
  });

  const [patient] = await User.findOrCreate({
    where: { email: 'patient@meditrack.com' },
    defaults: {
      name: 'Patient One',
      passwordHash: bcrypt.hashSync('Patient123!', 10),
      role: 'patient',
      status: 'active',
    },
  });

  const Patient = require('./models').Patient;
  await Patient.findOrCreate({
    where: { userId: patient.id },
    defaults: {
      dob: '1985-07-18',
      gender: 'Female',
      phone: '555-123-4567',
      address: '123 Main St',
      insurance: 'Basic Health Plan',
      medicalHistory: 'No major illnesses.',
    },
  });
}

async function startServer() {
  try {
    await sequelize.sync();
    await seedInitialData();
    app.listen(port, () => {
      console.log(`Server listening on port ${port}`);
    });
  } catch (error) {
    console.error('Unable to start server', error);
    process.exit(1);
  }
}

startServer();
