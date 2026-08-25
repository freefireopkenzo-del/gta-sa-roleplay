const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/players', require('./routes/players'));
app.use('/api/characters', require('./routes/characters'));
app.use('/api/admin', require('./routes/admin'));

// Static files
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/ucp', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'ucp.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 GTA SA Roleplay Server çalışıyor: http://localhost:${PORT}`);
});
