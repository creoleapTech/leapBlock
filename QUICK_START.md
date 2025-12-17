# SQLite Integration - Quick Reference

## ⚡ Quick Setup (5 Minutes)

```powershell
# 1. Install packages
npm install

# 2. Create .env file
copy .env.example .env

# 3. Create data directory
mkdir data

# 4. Start backend
npm run backend
```

## 🔌 API Endpoints Quick Reference

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Create account | No |
| POST | `/api/auth/login` | Login & get token | No |
| POST | `/api/auth/logout` | Logout | Yes |
| GET | `/api/auth/me` | Get current user | Yes |
| GET | `/api/projects` | List user projects | Yes |
| POST | `/api/projects` | Create project | Yes |
| GET | `/api/projects/:id` | Get project | Yes |
| PUT | `/api/projects/:id` | Update project | Yes |
| DELETE | `/api/projects/:id` | Delete project | Yes |
| GET | `/api/projects/:id/executions` | Get execution history | Yes |
| GET | `/api/projects/:id/stats` | Get project stats | Yes |
| POST | `/api/execute` | Execute code | Yes |
| GET | `/api/execute/:id` | Get execution result | Yes |

## 📝 Example Requests

### 1. Register
```bash
POST http://localhost:3001/api/auth/register
Content-Type: application/json

{
  "username": "user123",
  "email": "user@example.com",
  "password": "password123"
}
```

### 2. Login
```bash
POST http://localhost:3001/api/auth/login
Content-Type: application/json

{
  "username": "user123",
  "password": "password123"
}
```

*Copy the `token` from response*

### 3. Create Project
```bash
POST http://localhost:3001/api/projects
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "My Project",
  "description": "Learning SQLite",
  "language": "python"
}
```

### 4. Update Code
```bash
PUT http://localhost:3001/api/projects/1
Authorization: Bearer <token>
Content-Type: application/json

{
  "code": "print('Hello SQLite')"
}
```

### 5. Execute Code
```bash
POST http://localhost:3001/api/execute
Authorization: Bearer <token>
Content-Type: application/json

{
  "code": "print('Hello')",
  "language": "python",
  "projectId": 1
}
```

## 📂 File Structure

```
backend/
├── database.js              ← SQLite setup
├── server.js                ← Express app
├── middleware/auth.js       ← JWT verification
├── models/
│   ├── User.js
│   ├── Project.js
│   ├── Execution.js
│   └── Session.js
└── routes/
    ├── auth.js
    ├── projects.js
    └── execute.js

data/
└── pictoblox.db             ← Database file (auto-created)
```

## 🔑 Environment Variables

```env
PORT=3001
JWT_SECRET=your-secret-key-here
NODE_ENV=development
```

## 🆘 Common Issues

| Issue | Solution |
|-------|----------|
| `Cannot find module 'sqlite3'` | Run `npm install` |
| `Database not found` | Create `data/` folder |
| `Invalid token` | Check token hasn't expired |
| `Access denied` | Verify user owns the resource |
| `Port 3001 in use` | Change PORT in `.env` or kill process |

## 📊 Database Tables

### users
- User accounts with passwords
- Email & username unique constraints

### projects
- Stores code projects
- Associated with user_id
- Supports multiple languages

### executions
- Tracks code execution history
- Stores output & error messages
- Records execution time

### sessions
- Manages JWT tokens
- Token expiration tracking
- Per-user session management

## 🚀 Next Steps

- Implement real code execution engine
- Add WebSocket for real-time collaboration
- Create frontend API service
- Add database migrations system
- Setup automated backups

---

**For detailed docs, see:** `SQLITE_SETUP.md` and `SQLITE_INTEGRATION.md`
