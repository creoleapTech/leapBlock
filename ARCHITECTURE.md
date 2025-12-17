# 🏗️ SQLite Integration - Architecture Overview

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        PictoBlox Frontend                        │
│                   (React + Vite + Electron)                     │
└─────────────┬───────────────────────────────────────────────────┘
              │
              │ HTTP/REST API
              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Express.js Backend Server                     │
│                   (Port 3001 by default)                        │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    Routes & Endpoints                    │  │
│  ├──────────────────────────────────────────────────────────┤  │
│  │ • /api/auth       (Login, Register, Logout)             │  │
│  │ • /api/projects   (CRUD operations)                     │  │
│  │ • /api/execute    (Code execution)                      │  │
│  └──────────────────────────────────────────────────────────┘  │
│                            ▲                                     │
│                            │ JWT Auth Middleware                 │
│                            ▼                                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                   Business Logic Layer                   │  │
│  ├──────────────────────────────────────────────────────────┤  │
│  │ • User Model         (Register, Login, Verify)          │  │
│  │ • Project Model      (CRUD Operations)                  │  │
│  │ • Execution Model    (Run & Track Code)                 │  │
│  │ • Session Model      (Token Management)                 │  │
│  └──────────────────────────────────────────────────────────┘  │
│                            ▲                                     │
│                            │ Database Queries                    │
│                            ▼                                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │            Database Abstraction Layer (DAL)              │  │
│  ├──────────────────────────────────────────────────────────┤  │
│  │ • dbRun()    - Execute INSERT/UPDATE/DELETE              │  │
│  │ • dbGet()    - Fetch Single Row                          │  │
│  │ • dbAll()    - Fetch Multiple Rows                       │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────┬───────────────────────────────────────────────────┘
              │
              │ SQL Queries
              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      SQLite Database                             │
│                   (data/pictoblox.db)                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │    users     │  │  projects    │  │  executions  │          │
│  ├──────────────┤  ├──────────────┤  ├──────────────┤          │
│  │ • id         │  │ • id         │  │ • id         │          │
│  │ • username   │  │ • user_id FK │  │ • project_id │          │
│  │ • email      │  │ • name       │  │ • code       │          │
│  │ • password   │  │ • code       │  │ • output     │          │
│  │ • timestamps │  │ • language   │  │ • error      │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
│                                                                  │
│  ┌──────────────┐                                               │
│  │   sessions   │                                               │
│  ├──────────────┤                                               │
│  │ • id         │                                               │
│  │ • user_id FK │                                               │
│  │ • token      │                                               │
│  │ • expires_at │                                               │
│  └──────────────┘                                               │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

## Request Flow Example: User Login

```
1. User submits login form
   ↓
2. Frontend POST /api/auth/login
   ├─ Body: { username, password }
   ↓
3. Express Route Handler (routes/auth.js)
   ├─ Extract username & password
   ↓
4. Call User Model
   ├─ User.findByUsername(username)
   ├─ Query: SELECT * FROM users WHERE username = ?
   ↓
5. Database returns user record
   ↓
6. User Model verifies password
   ├─ bcrypt.compare(password, storedPassword)
   ↓
7. Password matches
   ├─ Generate JWT token
   ├─ Create session record
   ↓
8. Response: { token, user info }
   ↓
9. Frontend stores token
   ├─ Use in Authorization header for future requests
```

## Request Flow Example: Create Project

```
1. User clicks "New Project"
   ↓
2. Frontend POST /api/projects
   ├─ Headers: Authorization: Bearer <TOKEN>
   ├─ Body: { name, description, language }
   ↓
3. Express Middleware: JWT Verification
   ├─ Extract token from header
   ├─ Verify signature and expiration
   ├─ Set req.user = decoded payload
   ↓
4. Route Handler (routes/projects.js)
   ├─ Extract user ID from req.user
   ├─ Extract project info from req.body
   ↓
5. Call Project Model
   ├─ Project.create(userId, name, description, language)
   ├─ Query: INSERT INTO projects (user_id, name, ...)
   ↓
6. Database stores project
   ├─ Returns project ID
   ↓
7. Fetch created project
   ├─ Query: SELECT * FROM projects WHERE id = ?
   ↓
8. Response: { id, name, description, language, ... }
   ↓
9. Frontend displays project
```

## Data Flow: Code Execution

```
1. User submits code to execute
   ↓
2. Frontend POST /api/execute
   ├─ { code, language, projectId }
   ├─ Authorization: Bearer <TOKEN>
   ↓
3. Route Handler validates
   ├─ Check token & user
   ├─ Verify project ownership
   ↓
4. Create Execution Record
   ├─ Execution.create(projectId, code, language)
   ├─ INSERT INTO executions (project_id, code, ...)
   ├─ Status: 'pending'
   ↓
5. Execute Code (placeholder - to be implemented)
   ├─ Run code in sandbox
   ├─ Capture output/errors
   ├─ Measure execution time
   ↓
6. Update Execution Record
   ├─ Execution.updateStatus(id, 'completed', output, null, time)
   ├─ UPDATE executions SET status, output, ...
   ↓
7. Return Results
   ├─ { executionId, status, output, executionTime }
   ↓
8. Frontend displays output
```

## Authentication Flow

```
┌─────────────────────────────────────────┐
│           User Registration             │
├─────────────────────────────────────────┤
│                                         │
│  1. POST /api/auth/register             │
│     └─ { username, email, password }    │
│                                         │
│  2. Validate inputs                     │
│     └─ Check unique constraints         │
│                                         │
│  3. Hash password                       │
│     └─ bcrypt.hash(password, 10)        │
│                                         │
│  4. Store in database                   │
│     └─ INSERT INTO users (...)          │
│                                         │
│  5. Return success                      │
│     └─ { userId, message }              │
│                                         │
└─────────────────────────────────────────┘
               ▼
┌─────────────────────────────────────────┐
│            User Login                   │
├─────────────────────────────────────────┤
│                                         │
│  1. POST /api/auth/login                │
│     └─ { username, password }           │
│                                         │
│  2. Find user                           │
│     └─ SELECT * FROM users WHERE ...    │
│                                         │
│  3. Verify password                     │
│     └─ bcrypt.compare(pwd, hashed)      │
│                                         │
│  4. Create JWT token                    │
│     └─ jwt.sign(payload, secret, ...)   │
│                                         │
│  5. Store session                       │
│     └─ INSERT INTO sessions (...)       │
│                                         │
│  6. Return token                        │
│     └─ { token, user, expiresIn }       │
│                                         │
└─────────────────────────────────────────┘
               ▼
┌─────────────────────────────────────────┐
│       Authenticated Requests            │
├─────────────────────────────────────────┤
│                                         │
│  1. Frontend includes token             │
│     └─ Authorization: Bearer <token>    │
│                                         │
│  2. Middleware verifies token           │
│     └─ jwt.verify(token, secret)        │
│                                         │
│  3. Token valid & not expired?          │
│     ├─ YES → Set req.user & continue    │
│     └─ NO → Return 401 Unauthorized     │
│                                         │
│  4. Route handler executes              │
│     └─ Uses req.user for authorization  │
│                                         │
└─────────────────────────────────────────┘
```

## File Organization

```
backend/
│
├── database.js                    Main database connection
│   ├── SQLite connection pool
│   ├── dbRun() - Promise wrapper for INSERT/UPDATE/DELETE
│   ├── dbGet() - Promise wrapper for SELECT single
│   └── dbAll() - Promise wrapper for SELECT multiple
│
├── server.js                      Express app entry point
│   ├── Middleware setup (CORS, JSON)
│   ├── Route mounting
│   ├── Error handling
│   └── Server startup
│
├── middleware/
│   └── auth.js                    JWT token verification
│       ├── Extract token from header
│       ├── Verify signature
│       ├── Check expiration
│       └── Inject user into request
│
├── models/
│   ├── User.js                    User operations
│   │   ├── create(username, email, password)
│   │   ├── findByUsername(username)
│   │   ├── findById(id)
│   │   └── verifyPassword(stored, plain)
│   │
│   ├── Project.js                 Project operations
│   │   ├── create(userId, name, ...)
│   │   ├── findById(id)
│   │   ├── findByUserId(userId)
│   │   ├── updateCode(id, code)
│   │   └── delete(id)
│   │
│   ├── Execution.js               Code execution operations
│   │   ├── create(projectId, code, language)
│   │   ├── findByProjectId(projectId)
│   │   ├── updateStatus(id, status, output, error, time)
│   │   └── getStats(projectId)
│   │
│   └── Session.js                 Session/token operations
│       ├── create(userId, token, expiresAt)
│       ├── findByToken(token)
│       ├── revoke(token)
│       └── revokeAll(userId)
│
└── routes/
    ├── auth.js                    Authentication endpoints
    │   ├── POST /register
    │   ├── POST /login
    │   ├── POST /logout
    │   └── GET /me
    │
    ├── projects.js                Project management endpoints
    │   ├── GET / (list projects)
    │   ├── POST / (create)
    │   ├── GET /:id (get single)
    │   ├── PUT /:id (update)
    │   ├── DELETE /:id (delete)
    │   ├── GET /:id/executions
    │   └── GET /:id/stats
    │
    └── execute.js                 Code execution endpoints
        ├── POST / (execute code)
        └── GET /:id (get result)
```

## Technology Stack

```
Backend:
├── Node.js              - JavaScript runtime
├── Express.js           - Web framework
├── SQLite3              - Database
├── JWT                  - Authentication
└── bcrypt               - Password hashing

Database:
├── SQLite               - Lightweight, file-based DB
├── SQL Queries          - Parameterized for safety
└── Foreign Keys         - Data integrity

Security:
├── bcrypt               - Password hashing
├── JWT                  - Token authentication
├── Parameterized SQL    - SQL injection prevention
└── User Authorization   - Access control
```

## Key Design Patterns

### 1. **Model-Route Pattern**
```
Request → Route Handler → Model → Database
         (validation)  (logic)   (persistence)
```

### 2. **Promise-based Async**
```
Routes use async/await with promise-based models
All database operations return promises
```

### 3. **Middleware Chain**
```
Request → CORS → JSON Parser → Auth Middleware → Route Handler
```

### 4. **Error Handling**
```
Try-catch blocks in route handlers
Global error middleware for unhandled errors
```

### 5. **Data Isolation**
```
Users can only access their own data
Foreign keys enforce relationships
```

---

This architecture provides:
✅ Clean separation of concerns
✅ Secure authentication
✅ Data persistence
✅ Scalable API design
✅ Error handling
✅ Access control
