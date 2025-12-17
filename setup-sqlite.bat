@echo off
REM SQLite Database Setup Script for Windows

echo Creating data directory...
if not exist "data" mkdir data

echo Installing dependencies...
call npm install

REM Create .env file if it doesn't exist
if not exist ".env" (
  copy .env.example .env
  echo .env file created. Please update it with your configuration.
)

echo.
echo ✅ SQLite setup complete!
echo 📁 Database will be created at: data\pictoblox.db
echo ▶️  Start the backend with: npm run backend
echo.
pause
