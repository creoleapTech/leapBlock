# 🚀 Quick Start Guide - PictoBlox with SQLite

## Installation Issues - Solutions

### If npm install fails:

**Option 1: Clean Install (Recommended)**
```powershell
# Remove old installations
Remove-Item node_modules -Recurse -Force
Remove-Item package-lock.json -Force

# Clean cache
npm cache clean --force

# Fresh install
npm install
```

**Option 2: Using Node Setup Script**
```powershell
node setup.js
```

---

## 🎯 Running PictoBlox

### Terminal 1: Start Backend Server
```powershell
npm run backend
```

Expected output:
```
🚀 PictoBlox Backend running on http://localhost:3001
💾 SQLite database location: d:\Pictoblox\data\pictoblox.db
Users table ready
Projects table ready
Executions table ready
Sessions table ready
```

### Terminal 2: Start Frontend Development Server
```powershell
npm run dev
```

Expected output:
```
VITE v5.0.8  ready in 500 ms
➜  Local:   http://localhost:5173/
```

### Open Browser
Go to: **http://localhost:5173**

---

## 📱 First Time Setup

1. **Click "Sign In"** button in top right
2. **Create Account**
   - Username: testuser
   - Email: test@example.com
   - Password: test123
3. **Click "Create Account"** button
4. **Sign In** with credentials
5. **Select a coding environment** (Junior Blocks, Blocks, Py Editor, etc.)
6. **Start coding!**

---

## ✅ Database Created

Your SQLite database is automatically created when the backend starts.

Location: `data/pictoblox.db`

Tables created:
- ✅ users (stores user accounts)
- ✅ projects (stores your code projects)
- ✅ executions (stores code run history)
- ✅ sessions (manages login tokens)

---

## 🐛 Troubleshooting

### "Port 5173 already in use"
```powershell
# Change port in package.json or use:
npm run dev -- --port 5174
```

### "Cannot connect to backend"
- Make sure backend is running on port 3001
- Check: http://localhost:3001/api/health
- Should return: `{ "status": "OK", ... }`

### "SQLite database not created"
- Backend creates it automatically
- Check `data/` folder exists
- Restart backend: `npm run backend`

### "npm install still fails"
```powershell
# Try npm ci instead of install
npm ci

# Or update npm itself
npm install -g npm@latest
npm install
```

---

## 📊 Testing the API

### Test Backend Health
```powershell
curl http://localhost:3001/api/health
```

### Create Account
```powershell
$body = @{
    username = "test"
    email = "test@example.com"
    password = "pass123"
} | ConvertTo-Json

curl -X POST http://localhost:3001/api/auth/register `
  -H "Content-Type: application/json" `
  -d $body
```

---

## 📁 Project Structure

```
pictoblox/
├── backend/
│   ├── database.js          # SQLite connection
│   ├── server.js            # Express server
│   ├── models/              # Database models
│   ├── routes/              # API endpoints
│   └── middleware/          # JWT auth
├── src/
│   ├── components/
│   │   ├── SelectionScreen.jsx   # Home page
│   │   └── AuthModal.jsx         # Login/Register
│   ├── pages/
│   │   ├── Blocks.jsx
│   │   ├── JuniorBlocks.jsx
│   │   ├── PyEditor.jsx
│   │   └── ...
│   └── App.jsx              # Main app
├── data/
│   └── pictoblox.db         # SQLite database
└── package.json
```

---

## 🔐 Security

- Passwords are hashed with bcrypt
- API uses JWT tokens for authentication
- Tokens expire in 7 days
- All data is stored in local SQLite database
- No external API calls (unless you configure them)

---

## 🎊 You're All Set!

1. ✅ Backend ready with SQLite
2. ✅ Frontend with authentication
3. ✅ Database auto-created
4. ✅ Ready to build projects

Happy coding! 🚀

---

**Need help?**
- Backend issues: Check server.js logs
- Frontend issues: Check browser console (F12)
- Database issues: Check data/pictoblox.db exists
