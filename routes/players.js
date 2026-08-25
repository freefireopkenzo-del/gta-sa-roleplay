const express = require('express');
const router = express.Router();

const players = [
  { id: 1, username: 'CJ_Gaming', level: 45, playtime: '200h', faction: 'Grove Street Families' },
  { id: 2, username: 'Officer_Mike', level: 38, playtime: '150h', faction: 'LSPD' },
  { id: 3, username: 'Dealer_Tony', level: 52, playtime: '350h', faction: 'Vagos Gang' }
];

// Tüm oyuncuları getir
router.get('/', (req, res) => {
  res.json(players);
});

// Belirli oyuncuyu getir
router.get('/:id', (req, res) => {
  const player = players.find(p => p.id === parseInt(req.params.id));
  if (!player) return res.status(404).json({ message: 'Oyuncu bulunamadı' });
  res.json(player);
});

// Oyuncu ekle (Admin)
router.post('/', (req, res) => {
  const newPlayer = {
    id: players.length + 1,
    ...req.body
  };
  players.push(newPlayer);
  res.status(201).json(newPlayer);
});

module.exports = router;
