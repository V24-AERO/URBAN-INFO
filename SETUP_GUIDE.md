# Urban Info - Setup & Running Guide

A complete smart city infrastructure governance portal with role-based access control.

## Quick Start

### Prerequisites
- Python 3.8+
- Node.js 14+ (for frontend)
- Windows/Mac/Linux

---

## Backend Setup & Running

### 1. Navigate to Backend Directory
```bash
cd backend
```

### 2. Create & Activate Virtual Environment
**Windows:**
```bash
python -m venv myenv
.\myenv\Scripts\Activate.ps1
```

**Mac/Linux:**
```bash
python -m venv myenv
source myenv/bin/activate
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 4. Run Backend Server
```bash
python -m uvicorn main:app --reload --port 8000
```

Backend will be available at: **http://localhost:8000**

### Default Test Credentials
- **Municipal Authority**: `muni` / `pass`
- **Ward Member**: `ward` / `pass`
- **Contractor**: `contract` / `pass`
- **Surveyor**: `survey` / `pass`

---

## Frontend Setup & Running

### 1. Install Node.js (if not already installed)
Download from: https://nodejs.org/ (LTS version recommended)

### 2. Navigate to Frontend Directory
```bash
cd frontend
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run Frontend Server
```bash
npm start
```

Frontend will open at: **http://localhost:3000**

---

## Project Structure

```
Urban Info/
├── backend/
│   ├── main.py              # FastAPI app & routes
│   ├── auth.py              # JWT authentication
│   ├── models.py            # SQLAlchemy models
│   ├── database.py          # Database connection
│   ├── requirements.txt      # Python dependencies
│   └── myenv/               # Virtual environment
│
└── frontend/
    ├── package.json         # NPM dependencies
    ├── public/
    │   └── index.html       # React root HTML
    └── src/
        ├── App.js           # Main React component
        ├── index.js         # React entry point
        └── components/
            ├── Login.js                 # Login form
            ├── Navbar.js                # Top navigation
            ├── Dashboard.js             # Role router
            ├── MunicipalDashboard.js    # Project creation
            ├── ContractorDashboard.js   # Project execution
            ├── WardDashboard.js         # Project approval
            ├── SurveyorDashboard.js     # Infrastructure update
            ├── Infrastructure.js        # Infrastructure view
            ├── ProjectForm.js           # Create projects
            └── EvidenceForm.js          # Upload evidence
```

---

## API Endpoints

### Authentication
- `POST /token` - Login (returns JWT token)
- `POST /users/` - Create new user

### Projects
- `GET /projects/` - List projects
- `POST /projects/` - Create project (Municipal Authority only)
- `PUT /projects/{id}/assign` - Assign contractor
- `PUT /projects/{id}/complete` - Mark as completed
- `POST /projects/{id}/evidence` - Upload evidence
- `PUT /projects/{id}/approve` - Approve/reject project

### Infrastructure
- `GET /infrastructure/` - List infrastructure
- `PUT /infrastructure/{id}` - Update condition (Surveyor only)

---

## Running Both Backend & Frontend

### Option 1: Two Terminal Windows
**Terminal 1 (Backend):**
```bash
cd backend
.\myenv\Scripts\Activate.ps1  # (Windows)
# or: source myenv/bin/activate  # (Mac/Linux)
python -m uvicorn main:app --reload --port 8000
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm start
```

### Option 2: Background Process (Windows PowerShell)
```bash
# Start backend in background
cd backend; .\myenv\Scripts\python.exe -m uvicorn main:app --reload --port 8000

# In new terminal, start frontend
cd frontend; npm start
```

---

## Troubleshooting

### Backend Won't Start
- ✅ Ensure Python virtual environment is activated
- ✅ Run `pip install -r requirements.txt` again
- ✅ Check port 8000 is not in use

### Frontend Won't Start
- ✅ Ensure Node.js is installed: `node --version`
- ✅ Delete `node_modules` and run `npm install` again
- ✅ Check port 3000 is not in use

### Login Fails
- ✅ Make sure backend is running on http://localhost:8000
- ✅ Try one of the default credentials
- ✅ Check browser console for CORS errors

### CORS Errors
- ✅ Backend CORS is configured to allow http://localhost:3000
- ✅ Make sure frontend is accessing http://localhost:8000 (not 127.0.0.1)

---

## Database
- SQLite database file: `backend/urbaninfo.db`
- Automatically created on first backend run
- Contains tables: users, projects, evidence, infrastructure

---

## Features by Role

### Municipal Authority
- Create infrastructure projects
- Assign contractors to projects
- View all projects
- Approve/reject completed projects

### Contractor
- View assigned projects
- Upload evidence for projects
- Mark projects as completed

### Ward Member
- Review completed projects
- Approve or reject projects

### Surveyor
- View infrastructure
- Update infrastructure condition (Good/Moderate/Critical)

---

## Development Tips
- Backend auto-reloads on code changes (reload mode enabled)
- Frontend hot-reloads on code changes
- Use browser DevTools to inspect network requests
- API documentation available at: http://localhost:8000/docs

---

## Production Deployment (Future)
- Replace SQLite with PostgreSQL
- Set `DEBUG=False` in FastAPI
- Use HTTPS/CORS properly
- Deploy backend to cloud (Heroku, AWS, Azure)
- Deploy frontend to CDN (Vercel, Netlify, S3)

---

Enjoy using Urban Info! 🏛️
