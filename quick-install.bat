@echo off
echo Installing dependencies...
echo.

echo [1/2] Installing Frontend Dependencies...
cd frontend
call npm install
cd ..
echo.

echo [2/2] Installing Backend Dependencies...
cd backend
call npm install
cd ..
echo.

echo ✅ All dependencies installed!
echo.
echo Next steps:
echo 1. Configure backend\.env with your database credentials
echo 2. Create MySQL database: CREATE DATABASE lms_db;
echo 3. Run: cd backend ^&^& npx prisma generate ^&^& npx prisma migrate dev --name init ^&^& npx prisma db seed
echo 4. Start servers (see README.md)
echo.
pause
