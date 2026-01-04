# =============================================================================
# STC Operations Hub - Build and Push Docker Images (PowerShell)
# =============================================================================
# Usage: .\scripts\build-and-push.ps1 [-Tag "v1.0.0"]
# =============================================================================

param(
    [string]$Tag = "latest"
)

$ErrorActionPreference = "Stop"

# Configuration
$Registry = "10.24.204.100:7443"
$Namespace = "nebula-codes"

$BackendImage = "${Registry}/${Namespace}/stc-hub-backend:${Tag}"
$FrontendImage = "${Registry}/${Namespace}/stc-hub-frontend:${Tag}"

Write-Host "==============================================" -ForegroundColor Cyan
Write-Host "Building STC Operations Hub Docker Images" -ForegroundColor Cyan
Write-Host "==============================================" -ForegroundColor Cyan
Write-Host "Registry: $Registry"
Write-Host "Tag: $Tag"
Write-Host "Backend Image: $BackendImage"
Write-Host "Frontend Image: $FrontendImage"
Write-Host "==============================================" -ForegroundColor Cyan

# Build backend
Write-Host ""
Write-Host "[1/4] Building backend image..." -ForegroundColor Yellow
docker build -t $BackendImage ./backend
if ($LASTEXITCODE -ne 0) { throw "Backend build failed" }

# Build frontend
Write-Host ""
Write-Host "[2/4] Building frontend image..." -ForegroundColor Yellow
docker build -t $FrontendImage ./frontend
if ($LASTEXITCODE -ne 0) { throw "Frontend build failed" }

# Push backend
Write-Host ""
Write-Host "[3/4] Pushing backend image..." -ForegroundColor Yellow
docker push $BackendImage
if ($LASTEXITCODE -ne 0) { throw "Backend push failed" }

# Push frontend
Write-Host ""
Write-Host "[4/4] Pushing frontend image..." -ForegroundColor Yellow
docker push $FrontendImage
if ($LASTEXITCODE -ne 0) { throw "Frontend push failed" }

Write-Host ""
Write-Host "==============================================" -ForegroundColor Green
Write-Host "Build and push completed successfully!" -ForegroundColor Green
Write-Host "==============================================" -ForegroundColor Green
Write-Host ""
Write-Host "To deploy to Docker Swarm, run:"
Write-Host "  docker stack deploy -c docker-compose.yml stc-hub" -ForegroundColor White
Write-Host ""
Write-Host "Or deploy via Portainer Stacks UI"
Write-Host "==============================================" -ForegroundColor Cyan
