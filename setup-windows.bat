@echo off
echo ========================================
echo Dynamic Form Builder - Windows Setup
echo ========================================
echo.

echo Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo Node.js: OK

echo.
echo Checking MongoDB installation...
mongod --version >nul 2>&1
if %errorlevel% neq 0 (
    echo WARNING: MongoDB is not installed or not in PATH
    echo Please install MongoDB from https://www.mongodb.com/try/download/community
    echo Or ensure MongoDB is running
)
echo.

echo ========================================
echo Setting up Backend (Server)
echo ========================================
cd server
if not exist ".env" (
    echo Creating .env file...
    copy .env.example .env
)
echo Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install server dependencies
    pause
    exit /b 1
)
cd ..

echo.
echo ========================================
echo Setting up Frontend (Client)
echo ========================================
cd client
echo Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install client dependencies
    pause
    exit /b 1
)
cd ..

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Make sure MongoDB is running
echo 2. Open TWO terminal windows
echo.
echo Terminal 1 - Start Backend:
echo    cd server
echo    npm run dev
echo.
echo Terminal 2 - Start Frontend:
echo    cd client
echo    npm run dev
echo.
echo Then open: http://localhost:5173
echo.
pause
