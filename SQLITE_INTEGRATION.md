# SQLite Database Integration Guide

This project now uses SQLite for persistent data storage. Here's what has been integrated:

## Database Structure

### Tables Created
1. **users** - User account information
2. **projects** - Coding projects created by users
3. **executions** - Code execution history and logs
4. **sessions** - User session tokens

## Files Added

### Database Layer
- `backend/database.js` - SQLite connection and promise wrappers

### Models
- `backend/models/User.js` - User management (create, find, verify password)
- `backend/models/Project.js` - Project CRUD operations
- `backend/models/Execution.js` - Code execution history
- `backend/models/Session.js` - Session management

### Routes
- `backend/routes/auth.js` - Authentication endpoints (register, login, logout)
- `backend/routes/projects.js` - Project management endpoints
- `backend/routes/execute.js` - Code execution endpoints

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create new user account
- `POST /api/auth/login` - Login and get JWT token
- `POST /api/auth/logout` - Logout and revoke token
- `GET /api/auth/me` - Get current user info

### Projects
- `GET /api/projects` - Get all user's projects
- `POST /api/projects` - Create new project
- `GET /api/projects/:id` - Get single project
- `PUT /api/projects/:id` - Update project (code or metadata)
- `DELETE /api/projects/:id` - Delete project
- `GET /api/projects/:id/executions` - Get execution history
- `GET /api/projects/:id/stats` - Get execution statistics

### Execute
- `POST /api/execute` - Execute code
- `GET /api/execute/:id` - Get execution details

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration:
```
PORT=3001
JWT_SECRET=your-secure-secret-key
NODE_ENV=development
```

4. Create data directory:
```bash
mkdir data
```

5. Start the backend server:
```bash
npm run backend
```

The SQLite database will be automatically created at `data/pictoblox.db` on first run.

## Usage Examples

### Register User
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"john","email":"john@example.com","password":"pass123"}'
```

### Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"john","password":"pass123"}'
```

### Create Project
```bash
curl -X POST http://localhost:3001/api/projects \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN_HERE" \
  -d '{"name":"My First Project","description":"Learning Python","language":"python"}'
```

### Update Project Code
```bash
curl -X PUT http://localhost:3001/api/projects/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN_HERE" \
  -d '{"code":"print(\"Hello World\")"}'
```

## Features

✅ User authentication with JWT tokens
✅ Project creation and management
✅ Code execution tracking
✅ Session management
✅ SQLite persistence
✅ RESTful API design
✅ Error handling and validation
✅ User authorization checks

## Next Steps

1. Implement actual code execution engine for Python, JavaScript, etc.
2. Add WebSocket support for real-time code execution
3. Implement file upload/download for project assets
4. Add collaborative editing features
5. Create database backup/export functionality
6. Add database indexing for performance optimization

## Data Folder

The `data/` folder will be created automatically and should contain:
- `pictoblox.db` - SQLite database file (generated on first run)

**Note:** Add `data/` to your `.gitignore` to avoid committing the database to version control.
