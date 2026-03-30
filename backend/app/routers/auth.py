from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import datetime
from .. import models, schemas, auth
from ..database import get_db

router = APIRouter(prefix="/api/auth", tags=["Authentication"])

@router.post("/login", response_model=schemas.Token)
def login(user_data: schemas.UserLogin, db: Session = Depends(get_db)):
    print(f"Login attempt: {user_data.email}")
    
    user = db.query(models.User).filter(models.User.email == user_data.email).first()
    
    if not user:
        print(f"User not found: {user_data.email}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )
    
    print(f"User found: {user.email} (Role: {user.role})")
    
    if not auth.verify_password(user_data.password, user.password_hash):
        print(f"Password mismatch for: {user_data.email}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )
    
    user.last_login = datetime.utcnow()
    db.commit()
    
    access_token = auth.create_access_token(data={"sub": user.id})
    print(f"Login successful for: {user_data.email}")
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": schemas.UserResponse.model_validate(user)
    }

@router.post("/register-agent", response_model=schemas.UserResponse)
def register_agent(agent_data: schemas.UserCreate, db: Session = Depends(get_db)):
    print(f"Registering agent: {agent_data.email}")
    
    existing = db.query(models.User).filter(models.User.email == agent_data.email).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    hashed_password = auth.get_password_hash(agent_data.password)
    db_agent = models.User(
        name=agent_data.name,
        email=agent_data.email,
        password_hash=hashed_password,
        role=models.UserRole.AGENT,
        company=agent_data.company,
        is_active=True
    )
    db.add(db_agent)
    db.commit()
    db.refresh(db_agent)
    
    print(f"Agent registered: {agent_data.email}")
    return db_agent
