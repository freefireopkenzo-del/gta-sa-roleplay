# 🎮 GTA San Andreas Roleplay - Website & UCP Panel

Website-je dhe UCP Panel i plotë për serverin e GTA San Andreas Roleplay me Node.js backend.

## 📋 Karakteristikat

✅ Home Page me informacione serveri  
✅ UCP Panel i plotë për lojtarët  
✅ Sistem Login/Register  
✅ Dashboard i Karaktereve  
✅ Inventari (placeholder)  
✅ Ndësimet e Llogaris  
✅ Admin Stats & Logs  
✅ Responsive Design  

## 🚀 Instalimi

```bash
# Clone repository
git clone https://github.com/freefireopkenzo-del/gta-sa-roleplay.git
cd gta-sa-roleplay

# Instaloni dependencies
npm install

# Kopjoj .env file
cp .env.example .env

# Nisja e serverit
npm start
```

Serveri do të jetë aktiv në `http://localhost:5000`

## 📁 Struktura e Projektit

```
gta-sa-roleplay/
├── server.js              # Serveri kryesor
├── package.json          # Dependencies
├── .env.example          # Variables e mjedisit
├── routes/               # API routes
│   ├── auth.js          # Login & Register
│   ├── players.js       # Player data
│   ├── characters.js    # Character management
│   └── admin.js         # Admin stats
└── public/              # Frontend files
    ├── index.html       # Home page
    ├── ucp.html         # UCP Panel
    ├── login.html       # Login page
    ├── register.html    # Register page
    ├── css/             # Stilet
    └── js/              # JavaScripts
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Regjistrohu
- `POST /api/auth/login` - Hyr

### Players
- `GET /api/players` - Shfaq të gjithë lojtarët
- `GET /api/players/:id` - Shfaq një lojtarë
- `POST /api/players` - Shto lojtarë (Admin)

### Characters
- `GET /api/characters` - Shfaq karakteret
- `GET /api/characters/:id` - Shfaq një karakter
- `POST /api/characters` - Krijo karakter

### Admin
- `GET /api/admin/stats` - Server stats
- `GET /api/admin/logs` - Server logs

## 🌐 Hosting në GitHub Pages

Për të hostuar frontend-in në GitHub Pages:

1. Shko në Settings → Pages
2. Zgjedh `main` branch dhe `/public` folder
3. Kliko Save
4. Website-ja do të jetë në: `https://freefireopkenzo-del.github.io/gta-sa-roleplay`

## 🔧 Konfigurimi

Ndryshoni variablat në `.env`:

```
PORT=5000
NODE_ENV=development
JWT_SECRET=your_secret_key
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password
DB_NAME=gta_roleplay
```

## 📝 Licensa

MIT License - Falas për përdorim personal dhe komercial

## 👨‍💻 Autor

Krijesuar për GTA SA Roleplay Community

---

**Gozuar me ❤️ për shqiptarët!** 🇦🇱
