# 🚀 Getting Started with SQLite Integration

## ⚡ 5-Minute Quick Start

### Prerequisites
- Node.js installed (v14 or higher)
- npm or yarn package manager

### Step 1: Install Dependencies (1 min)
```powershell
npm install
```

### Step 2: Create Environment File (30 sec)
```powershell
copy .env.example .env
```

Or manually create `.env`:
```env
PORT=3001
JWT_SECRET=your-secure-secret-key-change-this
NODE_ENV=development
```

### Step 3: Create Data Directory (30 sec)
```powershell
mkdir data
```

### Step 4: Start Backend Server (30 sec)
```powershell
npm run backend
```

You should see:
```
✅ 🚀 PictoBlox Backend running on http://localhost:3001
📊 Health check: http://localhost:3001/api/health
💾 SQLite database location: d:\Pictoblox\data\pictoblox.db
```

### Step 5: Test It Works (1 min)

Open a new PowerShell terminal and run:

```powershell
# Test health check
curl http://localhost:3001/api/health
```

Expected response:
```json
{
  "status": "OK",
  "message": "PictoBlox Backend is running with SQLite database"
}
```

✅ **Success!** Your database is running.

---

## 📚 First API Calls

### 1️⃣ Register a User

```powershell
$body = @{
    username = "demo_user"
    email = "demo@example.com"
    password = "secure_password_123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3001/api/auth/register" `
  -Method Post `
  -Headers @{"Content-Type" = "application/json"} `
  -Body $body
```

**Response:**
```json
{
  "message": "User registered successfully",
  "userId": 1
}
```

### 2️⃣ Login

```powershell
$body = @{
    username = "demo_user"
    password = "secure_password_123"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3001/api/auth/login" `
  -Method Post `
  -Headers @{"Content-Type" = "application/json"} `
  -Body $body

# Save the token
$token = $response.token
Write-Host "Token: $token"
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "demo_user",
    "email": "demo@example.com"
  }
}
```

### 3️⃣ Create a Project

```powershell
$token = "YOUR_TOKEN_HERE"  # From login response

$body = @{
    name = "My First Project"
    description = "Learning SQLite Integration"
    language = "python"
} | ConvertTo-Json

$headers = @{
    "Content-Type" = "application/json"
    "Authorization" = "Bearer $token"
}

$project = Invoke-RestMethod -Uri "http://localhost:3001/api/projects" `
  -Method Post `
  -Headers $headers `
  -Body $body

Write-Host "Project ID: $($project.id)"
```

**Response:**
```json
{
  "id": 1,
  "user_id": 1,
  "name": "My First Project",
  "description": "Learning SQLite Integration",
  "language": "python",
  "code": "",
  "created_at": "2025-11-28T10:30:00Z",
  "updated_at": "2025-11-28T10:30:00Z"
}
```

### 4️⃣ Update Project Code

```powershell
$token = "YOUR_TOKEN_HERE"
$projectId = 1

$body = @{
    code = 'print("Hello from SQLite!")'
} | ConvertTo-Json

$headers = @{
    "Content-Type" = "application/json"
    "Authorization" = "Bearer $token"
}

Invoke-RestMethod -Uri "http://localhost:3001/api/projects/$projectId" `
  -Method Put `
  -Headers $headers `
  -Body $body
```

### 5️⃣ Get Your Projects

```powershell
$token = "YOUR_TOKEN_HERE"

$headers = @{
    "Authorization" = "Bearer $token"
}

$projects = Invoke-RestMethod -Uri "http://localhost:3001/api/projects" `
  -Method Get `
  -Headers $headers

$projects | ConvertTo-Json
```

---

## 🛠️ Development Workflow

### During Development

Terminal 1 - Backend:
```powershell
npm run backend
```

Terminal 2 - Frontend (optional):
```powershell
npm run dev
```

Terminal 3 - Testing:
```powershell
# Run API tests here
```

### Database Access

The SQLite database is stored at: `data/pictoblox.db`

View with SQLite browser:
```powershell
# Install SQLite browser (optional)
# Then open: data/pictoblox.db
```

### Common Development Tasks

**View API Logs:**
```
Check terminal running `npm run backend`
All requests and SQL queries are logged
```

**Reset Database:**
```powershell
# Stop the backend server
# Delete the database file
Remove-Item data/pictoblox.db

# Restart backend - tables recreate automatically
npm run backend
```

**Change Port:**
```
Edit .env file:
PORT=3002

Restart backend server
```

---

## 📖 Next Steps

### 1. Read Documentation
```
Quick Reference:           QUICK_START.md
Complete Setup Guide:      SQLITE_SETUP.md
Integration Details:       SQLITE_INTEGRATION.md
Architecture Overview:     ARCHITECTURE.md
API Checklist:            INTEGRATION_CHECKLIST.md
```

### 2. Test All Endpoints
```
Use Postman or curl to test all 13 API endpoints
Verify JWT authentication works
Check database persistence
```

### 3. Implement Code Execution
```
Current: Code execution returns placeholder
Future: Implement actual Python/JavaScript execution
```

### 4. Connect Frontend
```
Create API client service in React
Implement user authentication UI
Create project management interface
Add code editor integration
```

### 5. Add Real-time Features
```
WebSocket support
Live collaboration
Real-time notifications
```

---

## 🔍 Troubleshooting

### Issue: "Cannot find module 'sqlite3'"
**Solution:** Run `npm install`

### Issue: "Port 3001 in use"
**Solution:** Change PORT in `.env` or kill process using port 3001

### Issue: "Database file not found"
**Solution:** Create `data/` folder and restart server

### Issue: "Invalid token"
**Solution:** Token may have expired (7 days default) or invalid format

### Issue: "Access denied"
**Solution:** Verify token is valid and user owns the resource

### Issue: Server won't start
**Solution:** 
- Check for errors in terminal
- Ensure Node.js is installed: `node --version`
- Check .env file is correct
- Delete `data/pictoblox.db` and restart

---

## 📊 Monitoring

### Check Server Status
```powershell
curl http://localhost:3001/api/health
```

### Monitor Logs
- All logs output in terminal running `npm run backend`
- Database queries are logged
- Errors are logged with stack traces

### Database Inspection
```
Open data/pictoblox.db with SQLite browser
View tables: users, projects, executions, sessions
Check data persistence
```

---

## 🎯 Success Checklist

- [ ] npm install completed
- [ ] .env file created
- [ ] data/ directory created
- [ ] Backend server running on port 3001
- [ ] Health check endpoint responds
- [ ] User registration works
- [ ] User login returns token
- [ ] Can create projects with token
- [ ] Can update project code
- [ ] Can list projects
- [ ] Database file exists at data/pictoblox.db

---

## 💡 Tips & Tricks

**Use curl aliases for easier testing:**
```powershell
# Create reusable token variable
$token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

# Use in multiple requests
curl -H "Authorization: Bearer $token" http://localhost:3001/api/projects
```

**Pretty print JSON responses:**
```powershell
Invoke-RestMethod ... | ConvertTo-Json | Write-Host
```

**Save responses to file:**
```powershell
$response | ConvertTo-Json | Out-File response.json
```

**Test multiple endpoints in a script:**
```powershell
# Create test-api.ps1 and run all tests at once
.\test-api.ps1
```

---

## 📞 Need Help?

1. **Check Logs** - Look at terminal output for errors
2. **Read Docs** - See SQLITE_SETUP.md for detailed guide
3. **Review Code** - Check backend/server.js for route definitions
4. **Test Endpoints** - Use curl or Postman to test API
5. **Verify Database** - Open data/pictoblox.db with SQLite browser

---

**You're all set! Start with Step 1 above and you'll have a working SQLite database in 5 minutes.** ✅

*Happy coding! 🚀*
