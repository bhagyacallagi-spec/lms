@echo off
REM ===================================================================
REM Complete LMS Setup Script
REM ===================================================================

echo.
echo ╔═══════════════════════════════════════════════════════════╗
echo ║                                                           ║
echo ║   🎓 LMS Complete Setup                                   ║
echo ║                                                           ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.

echo [Step 1/5] Checking Node.js installation...
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install from https://nodejs.org/
    pause
    exit /b 1
)
echo [OK] Node.js found
node --version
echo.

echo [Step 2/5] Installing Frontend Dependencies...
cd frontend
if exist node_modules (
    echo Frontend already installed, reinstalling...
    rmdir /s /q node_modules
    del package-lock.json
)
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to install frontend dependencies
    pause
    exit /b 1
)
echo [OK] Frontend dependencies installed
cd ..
echo.

echo [Step 3/5] Installing Backend Dependencies...
cd backend
if exist node_modules (
    echo Backend already installed, reinstalling...
    rmdir /s /q node_modules
    del package-lock.json
)
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to install backend dependencies
    pause
    exit /b 1
)
echo [OK] Backend dependencies installed
cd ..
echo.

echo [Step 4/5] Setting up Environment Files...
if not exist backend\.env (
    copy backend\.env.example backend\.env
    echo [OK] Created backend\.env
    echo.
    echo ⚠️  IMPORTANT: Edit backend\.env with your MySQL credentials!
    echo    DATABASE_URL="mysql://root:YOUR_PASSWORD@localhost:3306/lms_db"
    echo.
) else (
    echo [OK] backend\.env already exists
)

if not exist frontend\.env.local (
    copy frontend\.env.local.example frontend\.env.local
    echo [OK] Created frontend\.env.local
) else (
    echo [OK] frontend\.env.local already exists
)
echo.

echo [Step 5/5] Database Setup Instructions...
echo.
echo ─────────────────────────────────────────────────────────────
echo To complete the setup, you need to set up MySQL:
echo ─────────────────────────────────────────────────────────────
echo.
echo 1. Open MySQL and run:
echo    CREATE DATABASE lms_db;
echo.
echo 2. Then edit backend\.env and update this line:
echo    DATABASE_URL="mysql://root:YOUR_PASSWORD@localhost:3306/lms_db"
echo.
echo 3. After that, run these commands:
echo    cd backend
echo    npx prisma generate
echo    npx prisma migrate dev --name init
echo    npx prisma db seed
echo.
echo ─────────────────────────────────────────────────────────────
echo.

echo ╔═══════════════════════════════════════════════════════════╗
echo ║                                                           ║
echo ║   ✅ Setup Complete!                                      ║
echo ║                                                           ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.
echo Next Steps:
echo ───────────
echo 1. Create MySQL database: lms_db
echo 2. Update backend\.env with your MySQL password
echo 3. Run database migrations (see instructions above)
echo 4. Start servers:
echo    Terminal 1: cd backend ^&^& npm run dev
echo    Terminal 2: cd frontend ^&^& npm run dev
echo 5. Visit: http://localhost:3000
echo.
echo Login Credentials:
echo    Email: student@example.com
echo    Password: password123
echo.
pause
