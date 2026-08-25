# 🎮 GTA San Andreas Roleplay - Advanced Configuration

Konfigurimi i plotë me database production dhe optimizime.

---

## 📊 Database Configuration

### Serverit të Database:
- **Host**: 45.8.187.109
- **Port**: 3306
- **User**: s86492_djego
- **Database**: u86492_gta_roleplay
- **Password**: ✅ Konfigurim në .env

### Tables të Kriuara:
1. **users** - Llogara e lojtarëve
2. **characters** - Karakteret në lojë
3. **players** - Profili i lojtarëve
4. **inventory** - Inventari i lojtarëve
5. **server_logs** - Logs e serverit
6. **admin_actions** - Aksionet administrative

---

## 🚀 Setup i Shpejtë

### 1. Setup Database Tables
```bash
chmod +x setup-database.sh
./setup-database.sh
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Konfigurimi i .env
Skedarëshi `.env` është konfiguruar me kredencialet tuaja:
```
DB_HOST=45.8.187.109
DB_PORT=3306
DB_USER=s86492_djego
DB_PASSWORD=SF4PgQwNG5bTfj4LPfBzho0s
DB_NAME=u86492_gta_roleplay
```

### 4. Nisja e Serverit
```bash
npm start
```

---

## 🌐 URLs

| URL | Përshkrimi |
|-----|------------|
| http://45.8.187.109:5000 | Home Page |
| http://45.8.187.109:5000/ucp | UCP Panel |
| http://45.8.187.109:5000/api/players | Players API |
| http://45.8.187.109:5000/api/characters | Characters API |
| http://45.8.187.109:5000/api/admin/stats | Admin Stats |

---

## 🔐 API Endpoints

### Authentication
```bash
# Register
POST /api/auth/register
Body: { username, email, password }

# Login
POST /api/auth/login
Body: { email, password }
```

### Players
```bash
# Get all players
GET /api/players

# Get single player
GET /api/players/:id

# Create player
POST /api/players
Body: { user_id, username, level, playtime, faction }
```

### Characters
```bash
# Get all characters
GET /api/characters

# Get user characters
GET /api/characters/user/:userId

# Get single character
GET /api/characters/:id

# Create character
POST /api/characters
Body: { user_id, name, age, job, level }

# Update character
PUT /api/characters/:id
Body: { name, age, job, level }
```

### Admin
```bash
# Server stats
GET /api/admin/stats

# Server logs
GET /api/admin/logs

# Server info
GET /api/admin/info
```

---

## 🐳 Docker Deployment

### Build Docker Image
```bash
docker build -t gta-sa-roleplay .
```

### Run with Docker
```bash
docker run -p 5000:5000 \
  -e DB_HOST=45.8.187.109 \
  -e DB_USER=s86492_djego \
  -e DB_PASSWORD=SF4PgQwNG5bTfj4LPfBzho0s \
  -e DB_NAME=u86492_gta_roleplay \
  gta-sa-roleplay
```

### Using Docker Compose
```bash
docker-compose up -d
```

---

## 📈 Performance Optimization

### Connection Pooling
- Pool size: 10 connections
- Queue limit: unlimited
- Auto-reconnect: enabled

### Database Indexes
- Email index on users
- Username index on users/players
- User_id index on characters/players
- Level index on players

### Caching Strategies
- Implement Redis për frequently accessed data
- Cache player stats për 5 minuta
- Cache server info për 1 minutë

---

## 🔒 Security Features

✅ **Password Hashing** - bcryptjs
✅ **JWT Authentication** - 24h token expiry
✅ **SQL Injection Prevention** - Parameterized queries
✅ **CORS Protection** - Configurable origins
✅ **Rate Limiting** - Coming soon
✅ **Input Validation** - All fields validated

---

## 📊 Database Backup

### Manual Backup
```bash
mysqldump -h 45.8.187.109 -u s86492_djego -p u86492_gta_roleplay > backup.sql
```

### Restore Backup
```bash
mysql -h 45.8.187.109 -u s86492_djego -p u86492_gta_roleplay < backup.sql
```

### Automated Backup (Linux Cron)
```bash
# Add to crontab
0 2 * * * mysqldump -h 45.8.187.109 -u s86492_djego -p SF4PgQwNG5bTfj4LPfBzho0s u86492_gta_roleplay > /backups/gta-sa-$(date +\%Y\%m\%d).sql
```

---

## 🐛 Troubleshooting

### Database Connection Error
```bash
# Test connection
mysql -h 45.8.187.109 -P 3306 -u s86492_djego -p

# Check firewall
telnet 45.8.187.109 3306
```

### Tables Not Found
```bash
# Run setup script again
./setup-database.sh
```

### Port Already in Use
```bash
# Change port në .env
PORT=5001
```

### Memory Issues
```bash
# Increase Node memory
NODE_OPTIONS=--max-old-space-size=2048 npm start
```

---

## 📞 Support

Pyetje apo probleme?
- 📧 Open GitHub Issue
- 💬 Contact Admin
- 📺 Check Documentation

---

**Good luck! 🚀 Gëzuar me sukses!**
