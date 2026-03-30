from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from .. import models, schemas, auth
from ..database import get_db

router = APIRouter(prefix="/api/colleges", tags=["Colleges"])

@router.get("/", response_model=List[schemas.CollegeResponse])
def get_colleges(
    skip: int = 0,
    limit: int = 100,
    search: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_active_user)
):
    query = db.query(models.College)
    if search:
        query = query.filter(
            models.College.name.ilike(f"%{search}%") |
            models.College.course.ilike(f"%{search}%")
        )
    colleges = query.offset(skip).limit(limit).all()
    return colleges

@router.post("/", response_model=schemas.CollegeResponse)
def create_college(
    college: schemas.CollegeCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_admin)
):
    db_college = models.College(**college.model_dump())
    db.add(db_college)
    db.commit()
    db.refresh(db_college)
    return db_college

@router.put("/{college_id}", response_model=schemas.CollegeResponse)
def update_college(
    college_id: int,
    college_update: schemas.CollegeUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_admin)
):
    college = db.query(models.College).filter(models.College.id == college_id).first()
    if not college:
        raise HTTPException(status_code=404, detail="College not found")
    for field, value in college_update.model_dump(exclude_unset=True).items():
        setattr(college, field, value)
    db.commit()
    db.refresh(college)
    return college

@router.delete("/{college_id}")
def delete_college(
    college_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_admin)
):
    college = db.query(models.College).filter(models.College.id == college_id).first()
    if not college:
        raise HTTPException(status_code=404, detail="College not found")
    db.delete(college)
    db.commit()
    return {"message": "College deleted"}
