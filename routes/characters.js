const express = require('express');
const router = express.Router();
const pool = require('../config/database');

// Get all characters
router.get('/', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [characters] = await connection.query('SELECT * FROM characters LIMIT 100');
    connection.release();
    res.json(characters);
  } catch (error) {
    console.error('Error fetching characters:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's characters
router.get('/user/:userId', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [characters] = await connection.query(
      'SELECT * FROM characters WHERE user_id = ?',
      [req.params.userId]
    );
    connection.release();
    res.json(characters);
  } catch (error) {
    console.error('Error fetching user characters:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single character
router.get('/:id', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [character] = await connection.query(
      'SELECT * FROM characters WHERE id = ?',
      [req.params.id]
    );
    connection.release();
    
    if (character.length === 0) {
      return res.status(404).json({ message: 'Character ay hindi nahanap' });
    }
    
    res.json(character[0]);
  } catch (error) {
    console.error('Error fetching character:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create character
router.post('/', async (req, res) => {
  try {
    const { user_id, name, age, job, level } = req.body;
    const connection = await pool.getConnection();
    
    const [result] = await connection.query(
      'INSERT INTO characters (user_id, name, age, job, level) VALUES (?, ?, ?, ?, ?)',
      [user_id, name, age, job, level || 1]
    );
    
    connection.release();
    
    res.status(201).json({
      id: result.insertId,
      user_id,
      name,
      age,
      job,
      level
    });
  } catch (error) {
    console.error('Error creating character:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update character
router.put('/:id', async (req, res) => {
  try {
    const { name, age, job, level } = req.body;
    const connection = await pool.getConnection();
    
    await connection.query(
      'UPDATE characters SET name = ?, age = ?, job = ?, level = ? WHERE id = ?',
      [name, age, job, level, req.params.id]
    );
    
    connection.release();
    res.json({ message: 'Character updated' });
  } catch (error) {
    console.error('Error updating character:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
