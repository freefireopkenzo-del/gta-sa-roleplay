const express = require('express');
const router = express.Router();

const stats = {
  totalPlayers: 1250,
  onlinePlayers: 324,
  totalCharacters: 3450,
  serverUptime: '99.8%',
  lastRestart: '2024-01-15 03:00 UTC'
};

router.get('/stats', (req, res) => {
  res.json(stats);
});

router.get('/logs', (req, res) => {
  res.json([
    { time: '2024-01-20 14:30', action: 'Player joined', details: 'CJ_Gaming' },
    { time: '2024-01-20 14:25', action: 'Admin command', details: '/kick OffensivePlayer' },
    { time: '2024-01-20 14:20', action: 'Server restart', details: 'Planned maintenance' }
  ]);
});

module.exports = router;
