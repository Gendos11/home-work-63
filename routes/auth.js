const express = require('express');
const jwt = require('jsonwebtoken');
const authMiddleware = require('../middleware/auth');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'change-this-secret';

const users = new Map();

function issueToken(username) {
  return jwt.sign({ username }, JWT_SECRET, { expiresIn: '1h' });
}

function setTokenCookie(res, token) {
  res.cookie('token', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 1000
  });
}

router.post('/register', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'username and password are required' });
  }

  if (users.has(username)) {
    return res.status(409).json({ message: 'User already exists' });
  }

  users.set(username, { username, password });

  const token = issueToken(username);
  setTokenCookie(res, token);

  return res.status(201).json({ message: 'User registered successfully', token });
});

router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'username and password are required' });
  }

  const user = users.get(username);
  if (!user || user.password !== password) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = issueToken(username);
  setTokenCookie(res, token);

  return res.json({ message: 'Login successful', token });
});

router.post('/logout', (req, res) => {
  res.clearCookie('token');
  return res.json({ message: 'Logout successful' });
});

router.get('/me', authMiddleware, (req, res) => {
  return res.json({ user: req.user });
});

module.exports = router;
