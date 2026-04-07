const express = require('express');
const router = express.Router();
const Pet = require('../models/Pet');
const { requireAuth } = require('../middleware/auth');

router.get('/', requireAuth, async (req, res) => {
  const pet = await Pet.findOne({ owner: req.session.userId });
  if (!pet) {
    return res.redirect('/pet/create');
  }
  pet.applyTimePassage();
  await pet.save();
  res.render('pet', { pet });
});

router.get('/create', requireAuth, async (req, res) => {
  const existingPet = await Pet.findOne({ owner: req.session.userId });
  if (existingPet) {
    return res.redirect('/pet');
  }
  res.render('create-pet');
});

router.post('/create', requireAuth, async (req, res) => {
  try {
    const { name } = req.body;
    const existingPet = await Pet.findOne({ owner: req.session.userId });
    if (existingPet) {
      return res.redirect('/pet');
    }
    const pet = new Pet({ name, owner: req.session.userId });
    await pet.save();
    res.redirect('/pet');
  } catch (error) {
    res.render('create-pet', { error: 'Nie udało się stworzyć zwierzaka' });
  }
});

router.post('/feed', requireAuth, async (req, res) => {
  const pet = await Pet.findOne({ owner: req.session.userId });
  if (pet) {
    pet.feed();
    await pet.save();
  }
    res.redirect('/pet');
});

router.post('/play', requireAuth, async (req, res) => {
  const pet = await Pet.findOne({ owner: req.session.userId });
  if (pet) {
    pet.play();
    await pet.save();
  }
  res.redirect('/pet');
});

router.post('/sleep', requireAuth, async (req, res) => {
  const pet = await Pet.findOne({ owner: req.session.userId });
  if (pet) {
    pet.sleep();
    await pet.save();
  }
  res.redirect('/pet');
});

module.exports = router;