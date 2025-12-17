# 🎯 PictoBlox Complete Setup Guide - Step by Step

## ✅ What You Have Now

- ✅ SQLite Database Backend
- ✅ User Authentication (Sign In/Register)
- ✅ Protected Routes (need login to access)
- ✅ Complete API (13 endpoints)
- ✅ Beautiful UI matching PictoBlox website

---

## 🚀 Installation & Running (5 Minutes)

### Step 1: Clean Install (If npm install failed before)

```powershell
# Navigate to project
cd d:\Pictoblox

# Remove old installation files
Remove-Item node_modules -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item package-lock.json -Force -ErrorAction SilentlyContinue

# Clean npm cache
npm cache clean --force

# Fresh install
npm install
```

**Wait for it to complete...** ✅

### Step 2: Create Data Directory

```powershell
# Create folder for SQLite database
mkdir data
```

### Step 3: Start Backend (Terminal 1)

```powershell
npm run backend
```

You should see:
```
🚀 PictoBlox Backend running on http://localhost:3001
📊 Health check: http://localhost:3001/api/health
💾 SQLite database location: d:\Pictoblox\data\pictoblox.db
Users table ready
Projects table ready
Executions table ready
Sessions table ready
```

✅ **Backend is running!**

### Step 4: Start Frontend (Terminal 2)

```powershell
npm run dev
```

You should see:
```
VITE v5.0.8  ready in X ms
➜  Local:   http://localhost:5173/
```

✅ **Frontend is running!**

### Step 5: Open Browser

Go to: **http://localhost:5173**

You should see the PictoBlox home page with beautiful gradient background.

---

## 📱 First Use - Create Your Account

### 1. Click "Sign In" Button
Top right corner of the page - you'll see a button with user icon.

### 2. Create New Account
- Click "Sign Up" link at bottom of login form
- Fill in:
  - **Username:** `myusername` (any username)
  - **Email:** `myemail@example.com` (any email)
  - **Password:** `mypassword123` (any password)
  - **Confirm Password:** (same as above)
- Click "Create Account"

### 3. Success!
You should see a success message. The modal will close.

### 4. Click Sign In Again
Now login with your credentials:
- **Username:** myusername
- **Password:** mypassword123
- Click "Sign In"

### 5. Now You Can Access Coding Environments!
Click on any environment card:
- 🧩 Junior Blocks
- 🎮 Blocks
- 🐍 Py Editor
- etc.

---

## 🗄️ Your Database

### Location
`d:\Pictoblox\data\pictoblox.db`

### What's Stored
Your account was automatically saved to:
- **users** table - Your username, email, hashed password
- **projects** table - Any projects you create
- **executions** table - History of code runs
- **sessions** table - Your login tokens

### Your Data is Local
Everything is stored on your computer. No data is sent to external servers!

---

## 🎨 UI Features

### Sign In Modal
- Beautiful dark theme with glassmorphism effect
- Shows/hide password toggle
- Toggle between login and register
- Error messages for invalid inputs
- Loading state during authentication

### Navigation Bar
- PictoBlox logo with animation
- Tutorials button
- Sign In/Out buttons
- Shows your username when logged in

### Home Page
- Hero section with shimmer effect
- 6 coding environment cards
- Organized by categories (Block Coding, Python, Advanced)
- Hover animations and effects
- Interactive stats section

---

## 🔧 Troubleshooting

### Problem: npm install takes too long / hangs
**Solution:**
```powershell
# Cancel with Ctrl+C

# Try clean install
npm cache clean --force
npm install --legacy-peer-deps
```

### Problem: "Cannot connect to backend"
**Solution:**
1. Make sure Terminal 1 is running `npm run backend`
2. Check no other app is using port 3001
3. Restart backend: `npm run backend`

### Problem: "Cannot get / " in browser
**Solution:**
1. Make sure Terminal 2 is running `npm run dev`
2. Go to http://localhost:5173 (not 5173/)
3. Check browser console for errors (F12)

### Problem: "Database connection error"
**Solution:**
1. Create `data` folder: `mkdir data`
2. Delete SQLite file: `Remove-Item data/pictoblox.db`
3. Restart backend: `npm run backend`
4. Database recreates automatically

### Problem: "Invalid credentials" on login
**Solution:**
1. Make sure you created an account first (Sign Up)
2. Use exact username and password you registered with
3. Check Caps Lock is off

### Problem: "Port 5173 already in use"
**Solution:**
```powershell
# Use different port
npm run dev -- --port 5174
# Then go to http://localhost:5174
```

---

## 📊 Testing the Backend API

### Test Health Check
```powershell
curl http://localhost:3001/api/health
```

Expected response:
```json
{
  "status": "OK",
  "message": "PictoBlox Backend is running with SQLite database"
}
```

### Register New User
```powershell
$body = @{
    username = "testuser"
    email = "test@example.com"
    password = "test123"
} | ConvertTo-Json

curl -X POST http://localhost:3001/api/auth/register `
  -H "Content-Type: application/json" `
  -d $body
```

### Login
```powershell
$body = @{
    username = "testuser"
    password = "test123"
} | ConvertTo-Json

$response = curl -X POST http://localhost:3001/api/auth/login `
  -H "Content-Type: application/json" `
  -d $body

$response | ConvertFrom-Json
```

---

## 🎯 How It Works

### Authentication Flow
```
1. User clicks "Sign In"
   ↓
2. AuthModal opens
   ↓
3. User fills form and clicks "Create Account" or "Sign In"
   ↓
4. Frontend sends request to backend (http://localhost:3001/api/auth/register or /login)
   ↓
5. Backend validates and stores in SQLite database
   ↓
6. If success, backend returns JWT token
   ↓
7. Frontend saves token to localStorage
   ↓
8. Frontend shows username in navbar
   ↓
9. User can now access protected pages
```

### Protected Routes
```
User clicks "Junior Blocks" without login
   ↓
App checks localStorage for token
   ↓
No token found → Redirect to home page (/)
   ↓
User clicks "Sign In" and logs in
   ↓
Token stored in localStorage
   ↓
User can now access any protected page (Junior Blocks, etc.)
```

### Database Structure
```
SQLite (data/pictoblox.db)
├── users
│   ├── id (unique)
│   ├── username (unique)
│   ├── email (unique)
│   ├── password (hashed with bcrypt)
│   └── timestamps
├── projects
│   ├── id
│   ├── user_id (links to users)
│   ├── name
│   ├── code
│   └── language
├── executions
│   ├── id
│   ├── project_id (links to projects)
│   ├── output
│   └── status
└── sessions
    ├── id
    ├── user_id (links to users)
    ├── token (JWT)
    └── expires_at
```

---

## 📁 File Structure

### Backend Files Created/Modified
```
backend/
├── database.js              ← SQLite connection
├── server.js               ← Updated with routes
├── middleware/
│   └── auth.js            ← JWT verification
├── models/
│   ├── User.js
│   ├── Project.js
│   ├── Execution.js
│   └── Session.js
└── routes/
    ├── auth.js
    ├── projects.js
    └── execute.js
```

### Frontend Files Created/Modified
```
src/
├── components/
│   ├── SelectionScreen.jsx    ← Updated with auth
│   └── AuthModal.jsx          ← New login/register
├── pages/
│   ├── Blocks.jsx
│   ├── JuniorBlocks.jsx
│   ├── PyEditor.jsx
│   └── ...
└── App.jsx                    ← Updated with protected routes
```

---

## 🎊 You're Ready!

1. ✅ Backend running on port 3001
2. ✅ Frontend running on port 5173
3. ✅ SQLite database created
4. ✅ Can create accounts
5. ✅ Can login and access code editors
6. ✅ All data saved locally

### Next Steps
1. Create some projects
2. Write code in editors
3. Explore different environments
4. Save and run projects
5. Have fun coding!

---

## 📞 Need Help?

Check these files:
- `INSTALL_GUIDE.md` - Installation troubleshooting
- `SQLITE_SETUP.md` - Database guide
- `GETTING_STARTED.md` - API examples

---

**Made with ❤️ for PictoBlox**
