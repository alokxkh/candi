const express = require('express');
const router = express.Router();
const Candidate = require('../models/Candidate');

// Add Candidate
router.post('/', async (req, res) => {
  try {
    const { name, email, skills, experience, bio, projects } = req.body;
    const newCandidate = new Candidate({
      name,
      email,
      skills,
      experience,
      bio,
      projects
    });
    const savedCandidate = await newCandidate.save();
    res.status(201).json(savedCandidate);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server Error' });
  }
});

// Get All Candidates
router.get('/', async (req, res) => {
  try {
    const candidates = await Candidate.find().sort({ createdAt: -1 });
    res.json(candidates);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server Error' });
  }
});

module.exports = router;
