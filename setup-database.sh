#!/bin/bash

# GTA SA Roleplay - Database Setup Script
# Run this to create all necessary tables in your MySQL database

echo "🎮 GTA SA Roleplay - Database Setup"
echo "===================================="

# Database credentials
HOST="45.8.187.109"
USER="s86492_djego"
PASSWORD="SF4PgQwNG5bTfj4LPfBzho0s"
DATABASE="u86492_gta_roleplay"
PORT=3306

echo "📝 Creating tables..."

mysql -h $HOST -P $PORT -u $USER -p$PASSWORD $DATABASE << EOF

-- Users Table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_username (username)
);

-- Characters Table
CREATE TABLE IF NOT EXISTS characters (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  age INT,
  job VARCHAR(255),
  level INT DEFAULT 1,
  money INT DEFAULT 0,
  bank INT DEFAULT 0,
  health INT DEFAULT 100,
  armor INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_name (name)
);

-- Players Table
CREATE TABLE IF NOT EXISTS players (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  username VARCHAR(255) UNIQUE NOT NULL,
  level INT DEFAULT 1,
  playtime INT DEFAULT 0,
  faction VARCHAR(255),
  money INT DEFAULT 0,
  bank INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_username (username),
  INDEX idx_level (level)
);

-- Inventory Table
CREATE TABLE IF NOT EXISTS inventory (
  id INT AUTO_INCREMENT PRIMARY KEY,
  character_id INT NOT NULL,
  item_name VARCHAR(255) NOT NULL,
  quantity INT DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (character_id) REFERENCES characters(id) ON DELETE CASCADE,
  INDEX idx_character_id (character_id)
);

-- Server Logs Table
CREATE TABLE IF NOT EXISTS server_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  log_type VARCHAR(100),
  message TEXT,
  user_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_type (log_type),
  INDEX idx_created_at (created_at)
);

-- Admin Actions Table
CREATE TABLE IF NOT EXISTS admin_actions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  admin_id INT NOT NULL,
  action VARCHAR(255),
  target_id INT,
  details TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (admin_id) REFERENCES users(id),
  INDEX idx_admin_id (admin_id),
  INDEX idx_created_at (created_at)
);

EOF

echo "✅ Database setup complete!"
echo "📊 Created tables:"
echo "   - users (Lojtarët)"
echo "   - characters (Karakteret)"
echo "   - players (Playersit)"
echo "   - inventory (Inventari)"
echo "   - server_logs (Logs)"
echo "   - admin_actions (Admin aksionet)"
echo ""
echo "🚀 Ready to start the server!"
