const express = require('express');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.get('/', (req, res) => {
  res.render('pug/index.pug', {
    title: 'PUG Page',
    theme: req.cookies.theme || 'light'
  });
});

router.get('/ejs', (req, res) => {
  res.render('ejs/index.ejs', {
    title: 'EJS Page',
    theme: req.cookies.theme || 'light'
  });
});

router.get('/protected', authMiddleware, (req, res) => {
  res.json({
    message: 'Protected route accessed successfully',
    user: req.user,
    theme: req.cookies.theme || 'light'
  });
});

module.exports = router;
