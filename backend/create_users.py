from app.database import SessionLocal, engine
from app import models

# Drop and recreate tables
models.Base.metadata.drop_all(bind=engine)
models.Base.metadata.create_all(bind=engine)

db = SessionLocal()

# Create admin
admin = models.User(
    name="System Administrator",
    email="admin@edulink.com",
    password_hash="admin123",
    role="admin",
    is_active=True
)
db.add(admin)
print("Admin created: admin@edulink.com / admin123")

# Create counselor
counselor = models.User(
    name="John Counselor",
    email="counselor@edulink.com",
    password_hash="counselor123",
    role="counselor",
    is_active=True
)
db.add(counselor)
print("Counselor created: counselor@edulink.com / counselor123")

db.commit()

# Verify
users = db.query(models.User).all()
print("\nUsers in database:")
for u in users:
    print(f"  {u.email} ({u.role}) - Password: {u.password_hash}")

db.close()
print("\nUsers created successfully!")
