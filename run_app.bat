@echo off
REM Urban Info - Quick Start Script for Windows

echo Starting Urban Info Application...
echo.

REM Check if running in the correct directory
if not exist "backend\main.py" (
    echo Error: Please run this script from the Urban Info root directory
    exit /b 1
)

REM Start backend in a new window
echo Starting Backend Server (FastAPI on port 8000)...
start cmd /k cd backend ^&^& .\myenv\Scripts\python.exe -m uvicorn main:app --reload --port 8000

REM Wait 3 seconds for backend to start
timeout /t 3 /nobreak

REM Start frontend in a new window (if Node.js is installed)
echo.
echo Starting Frontend Server (React on port 3000)...
echo Make sure you have Node.js installed!
echo.

if exist "frontend\package.json" (
    start cmd /k cd frontend ^&^& npm start
) else (
    echo Error: frontend/package.json not found
)

echo.
echo Urban Info is starting...
echo Backend: http://localhost:8000 (API) or http://localhost:8000/docs (Docs)
echo Frontend: http://localhost:3000
echo.
echo Default Credentials:
echo   muni (Municipal Authority)
echo   ward (Ward Member)
echo   contract (Contractor)
echo   survey (Surveyor)
echo   Password: pass
echo.
echo Press any key to close this window...
pause >nul
