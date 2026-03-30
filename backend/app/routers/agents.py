from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import models, schemas, auth
from ..database import get_db

router = APIRouter(prefix="/api/agents", tags=["Agents"])

@router.get("/", response_model=List[schemas.UserResponse])
def get_agents(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_admin)
):
    agents = db.query(models.User).filter(models.User.role == models.UserRole.AGENT).all()
    return agents

@router.get("/stats", response_model=schemas.AgentStats)
def get_agent_stats(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_agent)
):
    total_leads = db.query(models.Student).filter(
        models.Student.agent_id == current_user.id
    ).count()
    
    conversions = db.query(models.Student).filter(
        models.Student.agent_id == current_user.id,
        models.Student.status == models.StudentStatus.APPROVED
    ).count()
    
    return schemas.AgentStats(
        total_leads=total_leads,
        conversions=conversions,
        pending_commissions=0,
        total_earnings=current_user.total_commission or 0
    )
