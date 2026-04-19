const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User, Patient, Doctor } = require('../models');

function createJwt(user) {
  return jwt.sign(
    { id: user.id, role: user.role, email: user.email },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: '8h' }
  );
}

async function register(req, res) {
  const { name, email, password, role = 'patient', dob, gender, phone, address, insurance } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email, and password are required' });
  }

  const existing = await User.findOne({ where: { email } });
  if (existing) {
    return res.status(409).json({ message: 'Email already in use' });
  }

  const passwordHash = bcrypt.hashSync(password, 10);
  const user = await User.create({ name, email, passwordHash, role });

  if (role === 'patient') {
    await Patient.create({ userId: user.id, dob, gender, phone, address, insurance });
  }

  if (role === 'doctor') {
    await Doctor.create({ userId: user.id });
  }

  const token = createJwt(user);
  return res.status(201).json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
}

async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const user = await User.findOne({ where: { email } });
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const passwordMatches = bcrypt.compareSync(password, user.passwordHash);
  if (!passwordMatches) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = createJwt(user);
  return res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
}

module.exports = {
  register,
  login,
};
