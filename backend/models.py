from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    role = Column(String, nullable=False)

    projects = relationship("Project", back_populates="contractor_obj")
    evidences = relationship("Evidence", back_populates="uploader")


class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(String, nullable=True)
    area = Column(String, nullable=True)
    contractor = Column(Integer, ForeignKey("users.id"), nullable=True)
    status = Column(String, default="pending")

    contractor_obj = relationship("User", back_populates="projects")
    evidences = relationship("Evidence", back_populates="project")


class Evidence(Base):
    __tablename__ = "evidence"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey("projects.id"))
    file_path = Column(String, nullable=False)
    uploaded_by = Column(Integer, ForeignKey("users.id"))

    project = relationship("Project", back_populates="evidences")
    uploader = relationship("User", back_populates="evidences")


class Infrastructure(Base):
    __tablename__ = "infrastructure"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    area = Column(String, nullable=True)
    condition = Column(String, default="Good")
    last_updated_by = Column(Integer, ForeignKey("users.id"), nullable=True)

    updater = relationship("User")