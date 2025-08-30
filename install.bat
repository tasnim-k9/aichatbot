@echo off
echo ========================================
echo Solexity AI - MERN Stack Installation
echo ========================================
echo.

echo Installing frontend dependencies...
npm install
if %errorlevel% neq 0 (
    echo Error installing frontend dependencies
    pause
    exit /b 1
)

echo.
echo Installing backend dependencies...
cd backend
npm install
if %errorlevel% neq 0 (
    echo Error installing backend dependencies
    pause
    exit /b 1
)

echo.
echo Installing additional backend dependencies...
npm install helmet morgan express-rate-limit nodemon --save
if %errorlevel% neq 0 (
    echo Error installing additional backend dependencies
    pause
    exit /b 1
)

cd ..

echo.
echo ========================================
echo Installation Complete!
echo ========================================
echo.
echo To start the application:
echo.
echo 1. Start MongoDB (if using local MongoDB)
echo 2. Open a new terminal and run: cd backend && npm run dev
echo 3. Open another terminal and run: npm run dev
echo.
echo Frontend will be available at: http://localhost:3000
echo Backend will be available at: http://localhost:5000
echo.
pause
