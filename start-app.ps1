# College Management System Startup Script for PowerShell

Write-Host "Starting Dream University College Management System..." -ForegroundColor Green
Write-Host ""

# Set npm path
$npmPath = "C:\Program Files\nodejs\npm.cmd"
$backendDir = "C:\Users\chand\OneDrive\Dokumen\Desktop\MY DASHBOARD\backend"
$frontendDir = "C:\Users\chand\OneDrive\Dokumen\Desktop\MY DASHBOARD\frontend"

Write-Host "Starting Backend Server..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendDir'; & '$npmPath' run dev"

Start-Sleep -Seconds 3

Write-Host "Starting Frontend Server..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$frontendDir'; & '$npmPath' run dev"

Write-Host ""
Write-Host "Backend: http://localhost:5000" -ForegroundColor Yellow
Write-Host "Frontend: http://localhost:3004" -ForegroundColor Yellow
Write-Host ""
Write-Host "Application starting..." -ForegroundColor Green
