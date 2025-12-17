# 📋 SQLite Integration - Quick Reference Card

## ⚡ 5-Minute Setup

```powershell
npm install
copy .env.example .env
mkdir data
npm run backend
```

## 🔌 API Endpoints (All require JWT token except login/register)

### Authentication
```
POST   /api/auth/register              {"username","email","password"}
POST   /api/auth/login                 {"username","password"}
POST   /api/auth/logout                (requires token)
GET    /api/auth/me                    (requires token)
```

### Projects (All require token)
```
GET    /api/projects                   Get all user projects
POST   /api/projects                   {"name","description","language"}
GET    /api/projects/:id               Get specific project
PUT    /api/projects/:id               {"code"} or {"name","description"}
DELETE /api/projects/:id               Delete project
GET    /api/projects/:id/executions    Get execution history
GET    /api/projects/:id/stats         Get project stats
```

### Execute (Requires token)
```
POST   /api/execute                    {"code","language","projectId"}
GET    /api/execute/:id                Get execution result
```

## 📝 Example Requests

### Register User
```powershell
$body = @{
    username = "user"
    email = "user@example.com"
    password = "pass123"
} | ConvertTo-Json

curl -X POST http://localhost:3001/api/auth/register `
  -H "Content-Type: application/json" -d $body
```

### Login
```powershell
$body = @{
    username = "user"
    password = "pass123"
} | ConvertTo-Json

$response = curl -X POST http://localhost:3001/api/auth/login `
  -H "Content-Type: application/json" -d $body

$token = ($response | ConvertFrom-Json).token
```

### Create Project
```powershell
$body = @{
    name = "My Project"
    description = "Test"
    language = "python"
} | ConvertTo-Json

curl -X POST http://localhost:3001/api/projects `
  -H "Content-Type: application/json" `
  -H "Authorization: Bearer $token" `
  -d $body
```

### Update Code
```powershell
$body = @{
    code = 'print("hello")'
} | ConvertTo-Json

curl -X PUT http://localhost:3001/api/projects/1 `
  -H "Content-Type: application/json" `
  -H "Authorization: Bearer $token" `
  -d $body
```

## 🗄️ Database Tables

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| users | User accounts | id, username, email, password |
| projects | Code projects | id, user_id, name, code, language |
| executions | Execution history | id, project_id, output, error, status |
| sessions | JWT tokens | id, user_id, token, expires_at |

## 📂 File Structure

```
backend/
├── database.js             → SQLite setup
├── server.js              → Express app
├── middleware/auth.js     → JWT verification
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

## 🔐 Security

- JWT tokens expire in 7 days
- Passwords hashed with bcrypt
- All queries parameterized (SQL injection safe)
- Users can only access their own data
- Tokens revoked on logout

## ⚠️ Common Issues

| Problem | Solution |
|---------|----------|
| `module not found` | Run `npm install` |
| `port 3001 in use` | Change PORT in .env |
| `database not found` | Create `data/` folder |
| `invalid token` | Token may have expired or format wrong |
| `access denied` | User doesn't own the resource |

## 📚 Documentation

| File | Purpose |
|------|---------|
| INDEX.md | All docs index |
| GETTING_STARTED.md | Quick start |
| SQLITE_SETUP.md | Complete guide |
| QUICK_START.md | API reference |
| ARCHITECTURE.md | System design |

## 🎯 Common Workflows

### Register → Create Project → Execute Code
```powershell
# 1. Register
POST /api/auth/register

# 2. Login (get token)
POST /api/auth/login

# 3. Create project
POST /api/projects

# 4. Update code
PUT /api/projects/1

# 5. Execute
POST /api/execute
```

## 🚀 Start Server
```powershell
npm run backend
# Runs at http://localhost:3001
```

## 🧪 Test Health
```powershell
curl http://localhost:3001/api/health
```

Expected:
```json
{
  "status": "OK",
  "message": "PictoBlox Backend is running with SQLite database"
}
```

## 📊 Environment Variables (.env)

```env
PORT=3001
JWT_SECRET=your-secret-key
NODE_ENV=development
```

## ✅ Checklist

- [ ] npm install
- [ ] .env file created
- [ ] data/ folder created
- [ ] Backend running on port 3001
- [ ] Health check responds
- [ ] Can register user
- [ ] Can login & get token
- [ ] Can create project
- [ ] Can update code
- [ ] Database file exists

---

**Need more help?** See INDEX.md or GETTING_STARTED.md
