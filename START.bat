@echo off
echo ========================================
echo  Real-Time Chat App - Quick Start
echo ========================================
echo.
echo Starting the chat application...
echo.

echo [1/2] Starting Server...
start "Chat Server" cmd /k "cd server && npm start"

timeout /t 3 /nobreak >nul

echo [2/2] Starting Client...
start "Chat Client" cmd /k "cd client && npm start"

echo.
echo ========================================
echo  Both server and client are starting!
echo  Server: http://localhost:3001
echo  Client: http://localhost:3000
echo ========================================
echo.
echo You can close this window.
pause
