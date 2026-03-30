from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from .. import models, schemas, auth
from ..database import get_db

router = APIRouter(prefix="/api/students", tags=["Students"])

@router.get("/", response_model=List[schemas.StudentResponse])
def get_students(
    skip: int = 0,
    limit: int = 100,
    search: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_active_user)
):
    print(f"Get students requested by: {current_user.email}")
    
    query = db.query(models.Student)
    if current_user.role == models.UserRole.AGENT:
        query = query.filter(models.Student.agent_id == current_user.id)
    
    if search:
        query = query.filter(
            models.Student.name.ilike(f"%{search}%") |
            models.Student.email.ilike(f"%{search}%")
        )
    
    students = query.offset(skip).limit(limit).all()
    
    results = []
    for s in students:
        resp = schemas.StudentResponse.model_validate(s)
        if s.agent_id:
            agent = db.query(models.User).filter(models.User.id == s.agent_id).first()
            resp.agent_name = agent.name if agent else None
        results.append(resp)
    
    return results

@router.post("/", response_model=schemas.StudentResponse)
def create_student(
    student: schemas.StudentCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_active_user)
):
    print(f"Create student requested by: {current_user.email}")
    
    existing = db.query(models.Student).filter(models.Student.email == student.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Student email already exists")
    
    if current_user.role == models.UserRole.AGENT:
        student.agent_id = current_user.id
    
    db_student = models.Student(**student.model_dump())
    db.add(db_student)
    db.commit()
    db.refresh(db_student)
    return db_student
