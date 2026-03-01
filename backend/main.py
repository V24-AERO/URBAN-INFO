from fastapi import FastAPI, Depends, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
import shutil
import os

import models
from database import engine, get_db, SessionLocal
from auth import (
    create_access_token,
    authenticate_user,
    get_current_user,
    role_required,
    get_password_hash,
)

# Create tables
models.Base.metadata.create_all(bind=engine)


# ------------------ INIT DATA ------------------ #

def init_infra():
    db: Session = SessionLocal()
    if db.query(models.Infrastructure).count() == 0:
        items = [
            models.Infrastructure(name="Road A", area="Zone 1"),
            models.Infrastructure(name="Bridge B", area="Zone 2"),
        ]
        db.add_all(items)
        db.commit()
    db.close()


def init_users():
    db: Session = SessionLocal()
    if db.query(models.User).count() == 0:
        users = [
            models.User(username="muni", password_hash=get_password_hash("pass"), role="Municipal Authority"),
            models.User(username="ward", password_hash=get_password_hash("pass"), role="Ward Member"),
            models.User(username="contract", password_hash=get_password_hash("pass"), role="Contractor"),
            models.User(username="survey", password_hash=get_password_hash("pass"), role="Surveyor"),
        ]
        db.add_all(users)
        db.commit()
    db.close()


init_infra()
init_users()

# ------------------ APP ------------------ #

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

os.makedirs("uploads", exist_ok=True)


# ------------------ AUTH ------------------ #

@app.post("/token")
def login_for_access_token(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db),
):
    user = authenticate_user(db, form_data.username, form_data.password)
    if not user:
        raise HTTPException(status_code=401, detail="Incorrect username or password")

    access_token = create_access_token(
        data={"sub": user.username, "role": user.role}
    )

    return {"access_token": access_token, "token_type": "bearer"}


@app.post("/users/")
def create_user(username: str, password: str, role: str, db: Session = Depends(get_db)):
    hashed = get_password_hash(password)
    db_user = models.User(username=username, password_hash=hashed, role=role)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user


# ------------------ PROJECTS ------------------ #

@app.post("/projects/")
def create_project(
    title: str,
    description: str = None,
    area: str = None,
    contractor: int = None,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(role_required("Municipal Authority")),
):
    proj = models.Project(
        title=title,
        description=description,
        area=area,
        contractor=contractor,
    )
    db.add(proj)
    db.commit()
    db.refresh(proj)
    return proj


@app.get("/projects/")
def list_projects(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    if current_user.role == "Contractor":
        return db.query(models.Project).filter(
            models.Project.contractor == current_user.id
        ).all()
    return db.query(models.Project).all()


@app.put("/projects/{project_id}/assign")
def assign_contractor(
    project_id: int,
    contractor_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(role_required("Municipal Authority")),
):
    proj = db.get(models.Project, project_id)
    if not proj:
        raise HTTPException(status_code=404, detail="Project not found")

    proj.contractor = contractor_id
    db.commit()
    return proj


@app.put("/projects/{project_id}/complete")
def complete_project(
    project_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(role_required("Contractor")),
):
    proj = db.get(models.Project, project_id)
    if not proj:
        raise HTTPException(status_code=404, detail="Project not found")

    proj.status = "completed"
    db.commit()
    return proj


@app.post("/projects/{project_id}/evidence")
def upload_evidence(
    project_id: int,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(role_required("Contractor")),
):
    proj = db.get(models.Project, project_id)
    if not proj:
        raise HTTPException(status_code=404, detail="Project not found")

    file_location = f"uploads/{file.filename}"

    with open(file_location, "wb+") as file_object:
        shutil.copyfileobj(file.file, file_object)

    evid = models.Evidence(
        project_id=project_id,
        file_path=file_location,
        uploaded_by=current_user.id,
    )

    db.add(evid)
    db.commit()
    db.refresh(evid)

    return evid


@app.put("/projects/{project_id}/approve")
def approve_project(
    project_id: int,
    approve: bool,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(role_required("Ward Member")),
):
    proj = db.get(models.Project, project_id)
    if not proj:
        raise HTTPException(status_code=404, detail="Project not found")

    proj.status = "approved" if approve else "rejected"
    db.commit()
    return proj


# ------------------ INFRASTRUCTURE ------------------ #

@app.get("/infrastructure/")
def list_infra(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    return db.query(models.Infrastructure).all()


@app.put("/infrastructure/{infra_id}")
def update_infra(
    infra_id: int,
    condition: str,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(role_required("Surveyor")),
):
    infra = db.get(models.Infrastructure, infra_id)
    if not infra:
        raise HTTPException(status_code=404, detail="Infrastructure not found")

    infra.condition = condition
    db.commit()

    return infra