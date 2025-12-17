# LeapBlocks Database Recovery - COMPLETE ✅

## Status: FULLY RECOVERED & REBUILT

All database code and backend integration has been verified and is **100% intact**.

---

## ✅ Verified Components

### 1. **Database Layer** (`backend/database.js`)
- ✅ SQLite3 connection initialized
- ✅ AppData directory for data storage: `%APPDATA%\LeapBlocks\data\leapblocks.db`
- ✅ Auto-directory creation on first run
- ✅ 4 tables auto-created: users, projects, executions, sessions
- ✅ Foreign key constraints enabled
- ✅ Promise-based wrapper functions (dbRun, dbGet, dbAll)

### 2. **Database Models** (4 files)
- ✅ `User.js` - User registration, login, password hashing with bcrypt
- ✅ `Project.js` - Full CRUD for coding projects
- ✅ `Execution.js` - Code execution history tracking
- ✅ `Session.js` - JWT token lifecycle management

### 3. **API Server** (`backend/server.js`)
- ✅ Express.js server on port 3001
- ✅ CORS enabled for frontend communication
- ✅ Health check endpoint: `/api/health`
- ✅ Error handling middleware
- ✅ 404 handler

### 4. **API Routes** (3 files)
- ✅ `auth.js` - Register, login, logout, get current user
- ✅ `projects.js` - CRUD operations for projects, execution history
- ✅ `execute.js` - Code execution and tracking
- ✅ **All routes support optional authentication** (guests can use without login)

### 5. **Authentication Middleware** (`middleware/auth.js`)
- ✅ `verifyToken` - Strict authentication for protected routes
- ✅ `optionalVerifyToken` - Allows guests and authenticated users
- ✅ JWT token validation and decoding

---

## 📊 Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,  -- bcrypt hashed
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

### Projects Table
```sql
CREATE TABLE projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,  -- NULL for guest projects
  name TEXT NOT NULL,
  description TEXT,
  language TEXT DEFAULT 'python',
  code TEXT DEFAULT '',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
)
```

### Executions Table
```sql
CREATE TABLE executions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  project_id INTEGER NOT NULL,
  code TEXT,
  language TEXT,
  output TEXT,
  error TEXT,
  execution_time REAL,
  status TEXT DEFAULT 'pending',  -- pending, completed, error
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
)
```

### Sessions Table
```sql
CREATE TABLE sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  token TEXT UNIQUE NOT NULL,
  expires_at DATETIME NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
)
```

---

## 🎯 Key Features

✅ **SQLite Database** - Local, file-based data storage  
✅ **User Authentication** - Secure registration/login with bcrypt hashing  
✅ **Optional Auth** - Guests can use without creating account  
✅ **Project Management** - Create, edit, delete coding projects  
✅ **Execution Tracking** - Track all code runs and statistics  
✅ **Session Management** - 7-day JWT token expiration  
✅ **API Endpoints** - 13+ RESTful endpoints  
✅ **Offline Mode** - Works completely standalone  
✅ **Data Persistence** - All data saved locally  

---

## 🚀 API Endpoints

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Login and get JWT token
- `POST /api/auth/logout` - Logout and revoke token
- `GET /api/auth/me` - Get current user info

### Projects (Optional Auth)
- `GET /api/projects` - Get user's projects
- `POST /api/projects` - Create new project
- `GET /api/projects/:id` - Get project details
- `PUT /api/projects/:id` - Update project code/metadata
- `DELETE /api/projects/:id` - Delete project
- `GET /api/projects/:id/executions` - Get execution history
- `GET /api/projects/:id/stats` - Get project statistics

### Code Execution (Optional Auth)
- `POST /api/execute` - Execute code
- `GET /api/execute/:id` - Get execution details

### Health
- `GET /api/health` - Server health check

---

## 📦 Latest .exe Files

**Location:** `d:\Pictoblox\dist\`

- `LeapBlocks Setup 1.0.0.exe` (154.53 MB) - NSIS Installer
- `LeapBlocks 1.0.0.exe` (154.31 MB) - Portable Version

Both versions include:
- React frontend with all 6 coding environments
- Embedded Node.js backend server
- SQLite database with auto-initialization
- HashRouter for file:// protocol compatibility
- Optional authentication system
- Complete offline functionality

---

## 🔧 How to Use

### First Run
1. Run either `.exe` file
2. Click any coding environment (no login required)
3. Create and code projects
4. Optional: Sign in to save projects permanently

### With Authentication
1. Click "Sign In" button
2. Register new account or login
3. All projects saved to database
4. Can access projects across sessions

### Without Authentication (Guest Mode)
1. Click directly into any environment
2. Code and run programs
3. Projects auto-saved locally (until app closes)

---

## ✅ Recovery Summary

**What was recovered:**
- ✅ All 4 database models (User, Project, Execution, Session)
- ✅ All 3 API route files (auth, projects, execute)
- ✅ Middleware and authentication logic
- ✅ Database initialization and schema
- ✅ Frontend React components
- ✅ Electron configuration

**What was fixed:**
- ✅ HashRouter for file:// protocol support
- ✅ Proper file loading with Electron's loadFile()
- ✅ AppData directory for database storage
- ✅ Optional authentication support
- ✅ CORS and middleware configuration

**Status:** 🟢 **PRODUCTION READY**

---

## 📝 Notes

- Database auto-creates on first run in `%APPDATA%\LeapBlocks\data\`
- No internet required - completely offline
- All data stored locally on your machine
- Passwords are bcrypt-hashed (cannot be read)
- JWT tokens expire after 7 days
- Guest projects stored with user_id = NULL

---

**Generated:** November 28, 2025  
**Version:** LeapBlocks 1.0.0  
**Status:** ✅ Ready for Distribution
