#!/bin/bash
# Urban Info - Quick Start Script for Mac/Linux

echo "Starting Urban Info Application..."
echo ""

# Check if running in the correct directory
if [ ! -f "backend/main.py" ]; then
    echo "Error: Please run this script from the Urban Info root directory"
    exit 1
fi

# Check Python installation
if ! command -v python &> /dev/null; then
    echo "Error: Python is not installed"
    exit 1
fi

# Create and activate virtual environment if not already done
if [ ! -d "backend/myenv" ]; then
    echo "Creating Python virtual environment..."
    cd backend
    python -m venv myenv
    source myenv/bin/activate
    pip install -r requirements.txt
    cd ..
fi

# Start backend
echo "Starting Backend Server (FastAPI on port 8000)..."
cd backend
source myenv/bin/activate
python -m uvicorn main:app --reload --port 8000 &
BACKEND_PID=$!
cd ..

sleep 3

# Start frontend if Node.js is installed
if command -v node &> /dev/null; then
    echo "Starting Frontend Server (React on port 3000)..."
    cd frontend
    
    # Check if node_modules exists
    if [ ! -d "node_modules" ]; then
        echo "Installing frontend dependencies..."
        npm install
    fi
    
    npm start &
    FRONTEND_PID=$!
    cd ..
else
    echo "Warning: Node.js not found. Install from https://nodejs.org/"
    echo "After installing Node.js, run: cd frontend && npm install && npm start"
fi

echo ""
echo "Urban Info is starting..."
echo "Backend: http://localhost:8000 (API) or http://localhost:8000/docs (Docs)"
echo "Frontend: http://localhost:3000"
echo ""
echo "Default Credentials:"
echo "  muni (Municipal Authority)"
echo "  ward (Ward Member)"
echo "  contract (Contractor)"
echo "  survey (Surveyor)"
echo "  Password: pass"
echo ""
echo "Press Ctrl+C to stop the servers..."
echo ""

# Wait for signals
wait
