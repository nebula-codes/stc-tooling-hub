# STC Operations Hub - Startup Script
# This script starts both the backend and frontend development servers

$ErrorActionPreference = "Stop"
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  STC Operations Hub - Starting...     " -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if node is installed
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "ERROR: Node.js is not installed or not in PATH" -ForegroundColor Red
    exit 1
}

# Check if backend dependencies are installed
if (-not (Test-Path "$ScriptDir\backend\node_modules")) {
    Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
    Push-Location "$ScriptDir\backend"
    npm install
    Pop-Location
}

# Check if frontend dependencies are installed
if (-not (Test-Path "$ScriptDir\frontend\node_modules")) {
    Write-Host "Installing frontend dependencies..." -ForegroundColor Yellow
    Push-Location "$ScriptDir\frontend"
    npm install
    Pop-Location
}

# Check if database exists, if not run prisma db push
if (-not (Test-Path "$ScriptDir\backend\prisma\data\stc-hub.db")) {
    Write-Host "Initializing database..." -ForegroundColor Yellow
    Push-Location "$ScriptDir\backend"
    npx prisma db push
    Pop-Location
}

Write-Host "Starting Backend Server..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$ScriptDir\backend'; Write-Host 'Backend Server (http://localhost:3001)' -ForegroundColor Cyan; npm run dev"

# Wait a moment for backend to start
Start-Sleep -Seconds 2

Write-Host "Starting Frontend Server..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$ScriptDir\frontend'; Write-Host 'Frontend Server (http://localhost:5173)' -ForegroundColor Cyan; npm run dev"

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Servers Starting...                  " -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "  Backend:  http://localhost:3001      " -ForegroundColor White
Write-Host "  Frontend: http://localhost:5173      " -ForegroundColor White
Write-Host ""
Write-Host "  Press Enter to open the app...       " -ForegroundColor Gray
Write-Host ""

Read-Host

# Open the frontend in the default browser
Start-Process "http://localhost:5173"
