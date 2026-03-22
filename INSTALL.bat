@echo off
echo ========================================
echo  Real-Time Chat App - Installation
echo ========================================
echo.
echo Installing dependencies...
echo.

echo [1/2] Installing Server Dependencies...
cd server
call npm install
cd ..

echo.
echo [2/2] Installing Client Dependencies...
cd client
call npm install
cd ..

echo.
echo ========================================
echo  Installation Complete!
echo ========================================
echo.
echo To start the app, run START.bat
echo.
pause
