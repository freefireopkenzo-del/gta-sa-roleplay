# 🚀 Deployment Guide - GTA SA Roleplay

Ky dokument shpjegon se si ta deployosh aplikacionin në platform të ndryshme.

---

## 📋 Opcione të Disponueshme

### 1. **GitHub Pages (Frontend Only)** ⭐ FALAS
GitHub Pages ofron hosting falas për web-sitet statike.

**Setup:**
1. Shko në **Settings → Pages**
2. Zgjedh `main` branch
3. Zgjedh `/public` folder
4. Kliko **Save**

**URL:** `https://freefireopkenzo-del.github.io/gta-sa-roleplay`

✅ Përparësitë: Falas, i shpejtë, CDN global
❌ Kufizimet: Vetëm frontend, nuk ka backend

---

### 2. **Heroku** 💚 REKOMANDUESE

**Setup:**
```bash
# 1. Instaloji Heroku CLI
# Download: https://devcenter.heroku.com/articles/heroku-cli

# 2. Login në Heroku
heroku login

# 3. Krijo aplikacion
heroku create gta-sa-roleplay

# 4. Vendos variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your_secret_key

# 5. Deploy
git push heroku main

# 6. Shfaq logs
heroku logs --tail
```

**Kostoja:**
- Falas: 550 dyno hours/muaj (limited)
- Pagese: $7-50/muaj

**URL:** `https://gta-sa-roleplay.herokuapp.com`

---

### 3. **Railway.app** 🚂 SUPER I MIRË

**Setup:**
1. Shko në [railway.app](https://railway.app)
2. Login me GitHub
3. Kliko **New Project**
4. Zgjedh **Deploy from GitHub repo**
5. Zgjedh `gta-sa-roleplay`
6. Konfiguiri environment variables
7. Deploy automatikisht

**Kostoja:**
- $5 credit falas çdo muaj
- Pagese per extra: $0.50 CPU/hour

**URL:** Automatic domain.railway.app

---

### 4. **Vercel** ⚡ VETËM FRONTEND

**Setup:**
1. Shko në [vercel.com](https://vercel.com)
2. Login me GitHub
3. Import project
4. Konfiguiri build settings
5. Deploy

**Kostoja:** Falas

**URL:** Auto-generated `.vercel.app`

---

### 5. **Render.com** 🎨 ALTERNATIVË

**Setup:**
1. Shko në [render.com](https://render.com)
2. Connect GitHub account
3. New → Web Service
4. Zgjedh repository
5. Konfiguiri:
   - Build: `npm install`
   - Start: `npm start`

**Kostoja:** Falas (me pause pas 15 min inactivity)

---

### 6. **Docker (Local/VPS)** 🐳 AVANСIMET

**Setup:**
```bash
# Build Docker image
docker build -t gta-sa-roleplay .

# Run container
docker-compose up -d

# Shfaq logs
docker-compose logs -f

# Stop
docker-compose down
```

**Kostoja:** Depends sa VPS = $5-100/muaj

---

## 🏆 REKOMANDIMI FINAL

### Per testim/development:
```bash
npm install
npm start
```
→ Hyr në `http://localhost:5000`

### Per production:
**Railway.app** - Best choice!
- ✅ Falas credit $5/muaj
- ✅ Super i shpejtë
- ✅ Automatic deploys
- ✅ Suport i mirë
- ✅ Database hosting available

---

## 📊 Comparison Table

| Platform | Kostoja | Setup | Shpejtësia | Backend | Frontend |
|----------|---------|-------|-----------|---------|----------|
| GitHub Pages | Falas | ⭐⭐⭐ | Shumë i mirë | ❌ | ✅ |
| Heroku | Falas* | ⭐⭐ | I mirë | ✅ | ✅ |
| Railway | Falas* | ⭐⭐⭐ | Excellent | ✅ | ✅ |
| Vercel | Falas | ⭐⭐⭐ | Excellent | ❌ | ✅ |
| Render | Falas* | ⭐⭐⭐ | I mirë | ✅ | ✅ |
| Docker | Variabël | ⭐ | Shumë i mirë | ✅ | ✅ |

*Falas me limitacionet

---

## 🔒 Security Tips

1. **Never commit `.env` file** - Use `.env.example`
2. **Change JWT_SECRET** - Gjenero token të fortë
3. **Use HTTPS** - Always!
4. **Limit rate requests** - Protect from attacks
5. **Validate user inputs** - XSS/SQL injection prevention

---

## 📞 Support

Nuk e kupton diçka? Kontakto:
- 📧 GitHub Issues
- 💬 Discord Community
- 📺 YouTube Tutorial

---

**Good luck! 🚀**
