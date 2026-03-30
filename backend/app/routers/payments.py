from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime
from .. import models, schemas, auth
from ..database import get_db

router = APIRouter(prefix="/api/payments", tags=["Payments"])

@router.get("/", response_model=List[schemas.PaymentResponse])
def get_payments(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_active_user)
):
    query = db.query(models.Payment)
    payments = query.offset(skip).limit(limit).all()
    return payments

@router.post("/", response_model=schemas.PaymentResponse)
def create_payment(
    payment: schemas.PaymentCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_admin)
):
    student = db.query(models.Student).filter(models.Student.id == payment.student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    receipt_number = f"REC-{datetime.now().strftime('%Y%m%d')}-{payment.student_id}"
    
    db_payment = models.Payment(
        student_id=payment.student_id,
        amount=payment.amount,
        type=payment.type,
        payment_method=payment.payment_method,
        receipt_number=receipt_number,
        payment_date=datetime.utcnow(),
        created_by=current_user.id,
        status="paid"
    )
    db.add(db_payment)
    db.commit()
    db.refresh(db_payment)
    return db_payment
