const express = require('express');
const router = express.Router();
const User = require('../models/User');

router.get('/register', (req, res) => {
  res.render('register');
});

router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = new User({ username, password });
    await user.save();
    res.redirect('/auth/login');
  } catch (error) {
    res.render('register', { error: 'Nazwa użytkownika jest już zajęta' });
  }
});

router.get('/login', (req, res) => {
  res.render('login');
});

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (user && await user.comparePassword(password)) {
      req.session.userId = user._id;
      return res.redirect('/pet');
    }
    res.render('login', { error: 'Nieprawidłowa nazwa użytkownika lub hasło' });
  } catch (error) {
    res.render('login', { error: 'Nieprawidłowa nazwa użytkownika lub hasło' });
  }
});

router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/auth/login');
  });
});

module.exports = router;