const express = require('express');
const router = express.Router();
const pool = require('../config/database');

// Get all players
router.get('/', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [players] = await connection.query('SELECT * FROM players LIMIT 100');
    connection.release();
    res.json(players);
  } catch (error) {
    console.error('Error fetching players:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single player
router.get('/:id', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [player] = await connection.query('SELECT * FROM players WHERE id = ?', [req.params.id]);
    connection.release();
    
    if (player.length === 0) {
      return res.status(404).json({ message: 'Oyuncu bulunamadi' });
    }
    
    res.json(player[0]);
  } catch (error) {
    console.error('Error fetching player:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create player
router.post('/', async (req, res) => {
  try {
    const { user_id, username, level, playtime, faction } = req.body;
    const connection = await pool.getConnection();
    
    const [result] = await connection.query(
      'INSERT INTO players (user_id, username, level, playtime, faction) VALUES (?, ?, ?, ?, ?)',
      [user_id, username, level || 1, playtime || 0, faction]
    );
    
    connection.release();
    
    res.status(201).json({
      id: result.insertId,
      user_id,
      username,
      level,
      playtime,
      faction
    });
  } catch (error) {
    console.error('Error creating player:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
