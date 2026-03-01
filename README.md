# Urban Info

A simple full-stack hackathon-ready smart city infrastructure governance portal.

## Stack
- **Backend:** FastAPI (Python)
- **Database:** SQLite
- **Authentication:** JWT with role-based access control
- **Frontend:** React (Create React App) with Bootstrap

## Folder Structure
```
Urban Info/
├── backend/
│   ├── main.py
│   ├── auth.py
│   ├── models.py
│   ├── database.py
│   └── routers/ (unused, kept for extension)
└── frontend/
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── index.js
        ├── App.js
        └── components/
            ├── Login.js
            ├── Navbar.js
            ├── Dashboard.js
            ├── MunicipalDashboard.js
            ├── ContractorDashboard.js
            ├── WardDashboard.js
            ├── SurveyorDashboard.js
            ├── ProjectForm.js
            ├── EvidenceForm.js
```

## Setup

### Backend
1. Navigate to `backend` folder:
   ```bash
   cd "C:\Users\acer\OneDrive\Desktop\Urban Info\backend"
   ```
2. Create a virtual environment and activate it (Windows example):
   ```bash
   python -m venv venv
   .\venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install fastapi uvicorn sqlalchemy passlib[bcrypt] python-jose[cryptography]
   ```
4. Run the server:
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

### Frontend
1. Navigate to `frontend` folder and install:
   ```bash
   cd "C:\Users\acer\OneDrive\Desktop\Urban Info\frontend"
   npm install
   ```
2. Start React dev server:
   ```bash
   npm start
   ```

The frontend will run on `http://localhost:3000` and communicate with backend at port 8000.

## Example Test Users
You can create users via the `/users/` endpoint or prepopulate by running the following after starting backend:

```bash
# using curl or httpie
curl -X POST "http://localhost:8000/users/?username=muni&password=pass&role=Municipal%20Authority"
curl -X POST "http://localhost:8000/users/?username=ward&password=pass&role=Ward%20Member"
curl -X POST "http://localhost:8000/users/?username=contract&password=pass&role=Contractor"
curl -X POST "http://localhost:8000/users/?username=survey&password=pass&role=Surveyor"
```

Login credentials:
- Municipal Authority: `muni` / `pass`
- Ward Member: `ward` / `pass`
- Contractor: `contract` / `pass`
- Surveyor: `survey` / `pass`

## Usage
1. Register or log in using one of the test accounts.
2. Municipal Authority can create projects and assign contractors.
3. Contractors view assigned projects, upload evidence, and mark complete.
4. Ward Members approve or reject completed projects.
5. Surveyors update infrastructure conditions.

## Notes
- File uploads are stored under `backend/uploads/`.
- JWT tokens are stored in browser `localStorage`.
- Role-based routing protects both backend endpoints and frontend views.

## Extending
- Add routers in `backend/routers` for separation of concerns.
- Enhance UI with React Router, state management, etc.
- Swap SQLite for another database by editing `database.py`.

Enjoy! 🎉
