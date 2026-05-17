@echo off
REM HireHelper Quick Start Script for Windows
REM This script sets up the entire project

echo.
echo 🚀 HireHelper - Quick Start Setup
echo ==================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

echo ✅ Node.js version:
node --version
echo ✅ npm version:
npm --version
echo.

REM Backend Setup
echo 📦 Setting up Backend...
cd backend

if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
) else (
    echo Dependencies already installed
)

if not exist ".env" (
    copy .env.example .env
    echo ⚠️  Created .env file - please fill in your credentials
) else (
    echo ✅ .env file already exists
)

echo ✅ Backend setup complete!
echo.

REM Frontend Setup
echo 📦 Setting up Frontend...
cd ..\frontend

if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
) else (
    echo Dependencies already installed
)

if not exist ".env" (
    copy .env.example .env
    echo ✅ Created .env file for frontend
) else (
    echo ✅ .env file already exists
)

echo ✅ Frontend setup complete!
echo.

echo ==================================
echo ✨ Setup Complete!
echo ==================================
echo.
echo Next steps:
echo 1. Configure backend\.env with your:
echo    - MongoDB URI
echo    - Gmail credentials (email and app password)
echo    - Cloudinary credentials
echo    - JWT secret
echo.
echo 2. Start the backend:
echo    cd backend ^&^& npm run dev
echo.
echo 3. Start the frontend (in another terminal):
echo    cd frontend ^&^& npm run dev
echo.
echo 4. Open http://localhost:5173 in your browser
echo.
echo For detailed setup instructions, see SETUP_GUIDE.md
echo.
pause
