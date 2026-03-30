from app.database import SessionLocal, engine
from app import models
from app.auth import get_password_hash

def seed():
    print("Creating tables...")
    models.Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    
    # Create admin
    admin = db.query(models.User).filter(models.User.email == "admin@edulink.com").first()
    if not admin:
        admin = models.User(
            name="System Administrator",
            email="admin@edulink.com",
            password_hash=get_password_hash("admin123"),
            role=models.UserRole.ADMIN,
            is_active=True
        )
        db.add(admin)
        print("✅ Admin created: admin@edulink.com / admin123")
    
    # Create counselor
    counselor = db.query(models.User).filter(models.User.email == "counselor@edulink.com").first()
    if not counselor:
        counselor = models.User(
            name="John Counselor",
            email="counselor@edulink.com",
            password_hash=get_password_hash("counselor123"),
            role=models.UserRole.COUNSELOR,
            is_active=True
        )
        db.add(counselor)
        print("✅ Counselor created: counselor@edulink.com / counselor123")
    
    db.commit()
    
    print("\n=== Users in database ===")
    users = db.query(models.User).all()
    for u in users:
        print(f"  {u.email} ({u.role})")
    db.close()
    print("\n✅ Seeding complete!")

if __name__ == "__main__":
    seed()
