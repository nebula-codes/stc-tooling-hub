# STC Operations Hub - Stop Script
# This script stops all Node.js processes related to the project

Write-Host ""
Write-Host "Stopping STC Operations Hub servers..." -ForegroundColor Yellow
Write-Host ""

# Find and kill node processes on the specific ports
$backendPort = 3001
$frontendPort = 5173

# Kill process on backend port
$backendProcess = Get-NetTCPConnection -LocalPort $backendPort -ErrorAction SilentlyContinue |
    Select-Object -ExpandProperty OwningProcess -Unique

if ($backendProcess) {
    foreach ($pid in $backendProcess) {
        Write-Host "Stopping backend process (PID: $pid)..." -ForegroundColor Cyan
        Stop-Process -Id $pid -Force -ErrorAction SilentlyContinue
    }
}

# Kill process on frontend port
$frontendProcess = Get-NetTCPConnection -LocalPort $frontendPort -ErrorAction SilentlyContinue |
    Select-Object -ExpandProperty OwningProcess -Unique

if ($frontendProcess) {
    foreach ($pid in $frontendProcess) {
        Write-Host "Stopping frontend process (PID: $pid)..." -ForegroundColor Cyan
        Stop-Process -Id $pid -Force -ErrorAction SilentlyContinue
    }
}

Write-Host ""
Write-Host "All servers stopped." -ForegroundColor Green
Write-Host ""
