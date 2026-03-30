from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional
from enum import Enum

class UserRole(str, Enum):
    ADMIN = "admin"
    AGENT = "agent"

class StudentStatus(str, Enum):
    PENDING = "pending"
    SUBMITTED = "submitted"
    UNDER_REVIEW = "under_review"
    APPROVED = "approved"
    REJECTED = "rejected"
    ENROLLED = "enrolled"

class PaymentStatus(str, Enum):
    PENDING = "pending"
    PAID = "paid"
    FAILED = "failed"
    REFUNDED = "refunded"

# User Schemas
class UserBase(BaseModel):
    name: str
    email: EmailStr
    role: UserRole = UserRole.AGENT
    company: Optional[str] = None

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str
    role: UserRole

class UserResponse(UserBase):
    id: int
    is_active: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

# Student Schemas
class StudentBase(BaseModel):
    name: str
    email: EmailStr
    course: str

class StudentCreate(StudentBase):
    agent_id: Optional[int] = None

class StudentResponse(StudentBase):
    id: int
    status: StudentStatus
    agent_id: Optional[int]
    agent_name: Optional[str] = None
    application_date: datetime
    created_at: datetime
    
    class Config:
        from_attributes = True

# Payment Schemas
class PaymentBase(BaseModel):
    student_id: int
    amount: float
    type: str
    payment_method: str

class PaymentCreate(PaymentBase):
    pass

class PaymentResponse(PaymentBase):
    id: int
    status: PaymentStatus
    receipt_number: Optional[str]
    payment_date: Optional[datetime]
    created_at: datetime
    
    class Config:
        from_attributes = True

# Agent Stats
class AgentStats(BaseModel):
    total_leads: int
    conversions: int
    pending_commissions: float
    total_earnings: float

# Dashboard Stats
class DashboardStats(BaseModel):
    total_students: int
    pending_admissions: int
    total_agents: int
    total_revenue: float
