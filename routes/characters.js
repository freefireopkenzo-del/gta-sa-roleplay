const express = require('express');
const router = express.Router();

const characters = [
  { id: 1, name: 'Carl Johnson', age: 25, job: 'Street Hustler', level: 45 },
  { id: 2, username: 'Officer_Mike', character: 'Michael Smith', age: 32, job: 'Police Officer', level: 38 },
  { id: 3, name: 'Tony Lopez', age: 28, job: 'Gang Leader', level: 52 }
];

// Lahat ng characters
router.get('/', (req, res) => {
  res.json(characters);
});

// Isang character
router.get('/:id', (req, res) => {
  const char = characters.find(c => c.id === parseInt(req.params.id));
  if (!char) return res.status(404).json({ message: 'Character ay hindi nahanap' });
  res.json(char);
});

// Lumikha ng character
router.post('/', (req, res) => {
  const newChar = {
    id: characters.length + 1,
    ...req.body
  };
  characters.push(newChar);
  res.status(201).json(newChar);
});

module.exports = router;
