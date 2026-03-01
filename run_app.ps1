# Urban Info - Quick Start Script for Windows PowerShell
# Usage: ./run_app.ps1

Write-Host "Starting Urban Info Application..." -ForegroundColor Cyan
Write-Host ""

# Check if running in the correct directory
if (-not (Test-Path "backend\main.py")) {
    Write-Host "Error: Please run this script from the Urban Info root directory" -ForegroundColor Red
    exit 1
}

Write-Host "Starting Backend Server (FastAPI on port 8000)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList @"
Set-Location "$PSScriptRoot\backend"
.\myenv\Scripts\Activate.ps1
python -m uvicorn main:app --reload --port 8000
"@

Start-Sleep -Seconds 3

# Start frontend if Node.js is installed
if (Test-Path "frontend\package.json") {
    Write-Host "Starting Frontend Server (React on port 3000)..." -ForegroundColor Yellow
    
    # Check if Node.js is installed
    $nodeCheck = node --version 2>$null
    if ($LASTEXITCODE -eq 0) {
        Start-Process powershell -ArgumentList @"
Set-Location "$PSScriptRoot\frontend"
npm start
"@
    } else {
        Write-Host "Warning: Node.js not found. Install from https://nodejs.org/" -ForegroundColor Red
        Write-Host "After installing Node.js, run: cd frontend && npm install && npm start" -ForegroundColor Yellow
    }
} else {
    Write-Host "Error: frontend/package.json not found" -ForegroundColor Red
}

Write-Host ""
Write-Host "Urban Info is starting..." -ForegroundColor Green
Write-Host "Backend: http://localhost:8000 (API) or http://localhost:8000/docs (Docs)" -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Default Credentials:" -ForegroundColor Yellow
Write-Host "  muni (Municipal Authority)" -ForegroundColor Gray
Write-Host "  ward (Ward Member)" -ForegroundColor Gray
Write-Host "  contract (Contractor)" -ForegroundColor Gray
Write-Host "  survey (Surveyor)" -ForegroundColor Gray
Write-Host "  Password: pass" -ForegroundColor Gray
