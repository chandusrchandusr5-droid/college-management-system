@echo off
REM Start Backend Server
cd /d "c:\Users\chand\OneDrive\Dokumen\Desktop\MY DASHBOARD\backend"
start "Backend Server" cmd /k "C:\Program Files\nodejs\npm.cmd run dev"

REM Wait a moment
timeout /t 2 /nobreak

REM Start Frontend Server
cd /d "c:\Users\chand\OneDrive\Dokumen\Desktop\MY DASHBOARD\frontend"
start "Frontend Server" cmd /k "C:\Program Files\nodejs\npm.cmd run dev"

REM Open Browser
timeout /t 5 /nobreak
start http://localhost:3004
