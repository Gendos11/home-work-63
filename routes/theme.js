const express = require('express');

const router = express.Router();
const ALLOWED_THEMES = ['light', 'dark'];

router.get('/', (req, res) => {
  res.json({ theme: req.cookies.theme || 'light' });
});

router.post('/', (req, res) => {
  const { theme } = req.body;

  if (!theme || !ALLOWED_THEMES.includes(theme)) {
    return res.status(400).json({
      message: `Theme must be one of: ${ALLOWED_THEMES.join(', ')}`
    });
  }

  res.cookie('theme', theme, {
    maxAge: 30 * 24 * 60 * 60 * 1000,
    sameSite: 'lax'
  });

  return res.json({ message: 'Theme saved', theme });
});

module.exports = router;
