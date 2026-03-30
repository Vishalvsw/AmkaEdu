from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from .. import models, schemas, auth
from ..database import get_db

router = APIRouter(prefix="/api/dashboard", tags=["Dashboard"])

@router.get("/stats", response_model=schemas.DashboardStats)
def get_dashboard_stats(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_active_user)
):
    total_students = db.query(models.Student).count()
    pending_admissions = db.query(models.Student).filter(
        models.Student.status.in_([models.StudentStatus.PENDING, models.StudentStatus.SUBMITTED])
    ).count()
    total_agents = db.query(models.User).filter(models.User.role == models.UserRole.AGENT).count()
    total_revenue = 0  # Simplified for now
    
    return schemas.DashboardStats(
        total_students=total_students,
        pending_admissions=pending_admissions,
        total_agents=total_agents,
        total_revenue=total_revenue
    )
