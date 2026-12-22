const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const { JWT_SECRET } = require('../config/env');
const JWT_EXPIRES_IN = '30d';

const issueSession = (user) =>
  jwt.sign(
    { id: user.id, name: user.name, role: user.role || 'user' },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );

exports.register = async (req, res) => {
  const { name, phone, password } = req.body;
  if (!name || !phone) return res.status(400).json({ error: 'Name and phone are required' });
  if (!password || String(password).length < 4) return res.status(400).json({ error: 'Password must be at least 4 characters' });

  try {
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const existing = await db.prepare('SELECT * FROM users WHERE phone = ?').get(cleanPhone);
    if (existing) return res.status(409).json({ error: 'An account with this phone number already exists. Please login instead.' });

    const safeEmail = `${cleanPhone.replace(/\D/g, '') || Date.now()}@phone.local`;
    const hash = await bcrypt.hash(password, 10);
    const result = await db.prepare('INSERT INTO users (name, email, password_hash, phone, role) VALUES (?, ?, ?, ?, ?)').run(cleanName, safeEmail, hash, cleanPhone, 'user');

    const user = { id: result.lastInsertRowid, name: cleanName, phone: cleanPhone, role: 'user' };
    const token = issueSession(user);
    res.status(201).json({ success: true, token, user, mode: 'signup' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  const { phone, password } = req.body;
  if (!phone) return res.status(400).json({ error: 'Phone number is required' });
  if (!password) return res.status(400).json({ error: 'Password is required' });

  try {
    const user = await db.prepare('SELECT * FROM users WHERE phone = ?').get(phone.trim());
    if (!user) return res.status(404).json({ error: 'No account found for this phone number. Please register first.' });

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) return res.status(401).json({ error: 'Incorrect password. Please try again.' });

    const token = issueSession(user);
    res.json({
      success: true,
      token,
      user: { id: user.id, name: user.name, phone: user.phone, role: user.role || 'user' }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const users = await db.prepare('SELECT id, name, email, phone, role, created_at FROM users ORDER BY created_at DESC').all();
    res.json({ success: true, users });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.setPassword = async (req, res) => {
  const { password } = req.body;
  if (!password || String(password).length < 4) return res.status(400).json({ error: 'Password must be at least 4 characters' });
  try {
    const hash = await bcrypt.hash(password, 10);
    await db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(hash, req.user.id);
    res.json({ success: true, message: 'Password updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMe = async (req, res) => {
  try {
    const user = await db.prepare('SELECT id, name, phone, role FROM users WHERE id = ?').get(req.user.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
