from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import models, schemas, auth
from ..database import get_db

router = APIRouter(prefix="/api/admissions", tags=["Admissions"])

@router.get("/", response_model=List[schemas.AdmissionResponse])
def get_admissions(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_active_user)
):
    query = db.query(models.Admission)
    if current_user.role == models.UserRole.COUNSELOR:
        query = query.join(models.Lead).filter(models.Lead.assigned_to == current_user.id)
    admissions = query.offset(skip).limit(limit).all()
    return admissions

@router.post("/", response_model=schemas.AdmissionResponse)
def create_admission(
    admission: schemas.AdmissionCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_active_user)
):
    lead = db.query(models.Lead).filter(models.Lead.id == admission.lead_id).first()
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    college = db.query(models.College).filter(models.College.id == admission.college_id).first()
    if not college:
        raise HTTPException(status_code=404, detail="College not found")
    db_admission = models.Admission(**admission.model_dump())
    db.add(db_admission)
    lead.status = models.LeadStatus.ADMITTED
    db.commit()
    db.refresh(db_admission)
    return db_admission
