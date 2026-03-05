@echo off
REM ===================================================================
REM LMS Installation Script for Windows
REM ===================================================================
REM This script automates the entire setup process
REM Run this from the root lms/ directory
REM ===================================================================

echo.
echo ╔═══════════════════════════════════════════════════════════╗
echo ║                                                           ║
echo ║   🎓 LMS Installation Wizard                              ║
echo ║                                                           ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [✓] Node.js found: 
node --version
echo.

REM Install Backend Dependencies
echo ─────────────────────────────────────────────────────────────
echo Step 1: Installing Backend Dependencies...
echo ─────────────────────────────────────────────────────────────
cd backend
if exist node_modules (
    echo Backend dependencies already installed, skipping...
) else (
    echo Installing backend dependencies (this may take a minute)...
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo [ERROR] Failed to install backend dependencies
        pause
        exit /b 1
    )
)
echo [✓] Backend dependencies installed
echo.

REM Create .env file
echo ─────────────────────────────────────────────────────────────
echo Step 2: Setting up Backend Environment...
echo ─────────────────────────────────────────────────────────────
if exist .env (
    echo .env file already exists, skipping...
) else (
    copy .env.example .env
    echo.
    echo ⚠️  IMPORTANT: Edit backend\.env with your database credentials!
    echo.
    echo Default DATABASE_URL: mysql://root:password@localhost:3306/lms_db
    echo.
    pause
)
echo.

REM Generate Prisma Client
echo ─────────────────────────────────────────────────────────────
echo Step 3: Generating Prisma Client...
echo ─────────────────────────────────────────────────────────────
call npx prisma generate
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to generate Prisma client
    echo Make sure MySQL is running and DATABASE_URL is correct in .env
    pause
    exit /b 1
)
echo [✓] Prisma Client generated
echo.

REM Run Migrations
echo ─────────────────────────────────────────────────────────────
echo Step 4: Running Database Migrations...
echo ─────────────────────────────────────────────────────────────
call npx prisma migrate dev --name init
if %ERRORLEVEL% NEQ 0 (
    echo [WARNING] Migration failed - you can run it manually later
    echo Error: The database might not be set up yet
    echo.
    echo To fix:
    echo 1. Create MySQL database: CREATE DATABASE lms_db;
    echo 2. Update DATABASE_URL in .env
    echo 3. Run: npx prisma migrate dev --name init
    echo.
) else (
    echo [✓] Database migrations completed
)
echo.

REM Seed Database
echo ─────────────────────────────────────────────────────────────
echo Step 5: Seeding Database with Sample Data...
echo ─────────────────────────────────────────────────────────────
call npx prisma db seed
if %ERRORLEVEL% NEQ 0 (
    echo [WARNING] Seeding failed - you can run it manually later
    echo Run manually: npx prisma db seed
    echo.
) else (
    echo [✓] Database seeded with sample courses and user
)
echo.

cd ..

REM Install Frontend Dependencies
echo ─────────────────────────────────────────────────────────────
echo Step 6: Installing Frontend Dependencies...
echo ─────────────────────────────────────────────────────────────
cd frontend
if exist node_modules (
    echo Frontend dependencies already installed, skipping...
) else (
    echo Installing frontend dependencies (this may take a minute)...
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo [ERROR] Failed to install frontend dependencies
        pause
        exit /b 1
    )
)
echo [✓] Frontend dependencies installed
echo.

REM Create .env.local file
echo ─────────────────────────────────────────────────────────────
echo Step 7: Setting up Frontend Environment...
echo ─────────────────────────────────────────────────────────────
if exist .env.local (
    echo .env.local file already exists, skipping...
) else (
    copy .env.local.example .env.local
    echo [✓] Frontend environment created
)
echo.

cd ..

REM Summary
echo.
echo ╔═══════════════════════════════════════════════════════════╗
echo ║                                                           ║
echo ║   ✅ Installation Complete!                               ║
echo ║                                                           ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.
echo ─────────────────────────────────────────────────────────────
echo Next Steps:
echo ─────────────────────────────────────────────────────────────
echo.
echo 1. If you haven't already:
echo    - Edit backend\.env with your MySQL credentials
echo    - Create database: CREATE DATABASE lms_db;
echo.
echo 2. Start Backend (Terminal 1):
echo    cd backend
echo    npm run dev
echo.
echo 3. Start Frontend (Terminal 2):
echo    cd frontend
echo    npm run dev
echo.
echo 4. Open browser: http://localhost:3000
echo.
echo 5. Login with:
echo    Email: student@example.com
echo    Password: password123
echo.
echo ─────────────────────────────────────────────────────────────
echo Documentation:
echo   - Full docs: README.md
echo   - Quick start: QUICKSTART.md
echo   - Summary: PROJECT_SUMMARY.md
echo ─────────────────────────────────────────────────────────────
echo.
pause
