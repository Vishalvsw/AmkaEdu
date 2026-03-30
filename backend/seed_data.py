from app.database import SessionLocal, engine
from app import models

def seed():
    print("Creating tables...")
    models.Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    
    # Create admin user
    admin = db.query(models.User).filter(models.User.email == "admin@amka.com").first()
    if not admin:
        admin = models.User(
            name="System Administrator",
            email="admin@amka.com",
            password_hash="admin123",
            role=models.UserRole.ADMIN,
            is_active=True
        )
        db.add(admin)
        print("Admin created: admin@amka.com / admin123")
    else:
        print("Admin already exists")
    
    # Create agent user
    agent = db.query(models.User).filter(models.User.email == "agent@amka.com").first()
    if not agent:
        agent = models.User(
            name="John Smith",
            email="agent@amka.com",
            password_hash="agent123",
            role=models.UserRole.AGENT,
            is_active=True,
            company="Global Edu Solutions"
        )
        db.add(agent)
        print("Agent created: agent@amka.com / agent123")
    else:
        print("Agent already exists")
    
    # Create sample students
    students_data = [
        {"name": "Rahul Sharma", "email": "rahul@example.com", "course": "B.Sc. Nursing"},
        {"name": "Priya Verma", "email": "priya@example.com", "course": "MBA"},
        {"name": "Amit Patel", "email": "amit@example.com", "course": "Computer Science"},
    ]
    
    for s_data in students_data:
        existing = db.query(models.Student).filter(models.Student.email == s_data["email"]).first()
        if not existing:
            student = models.Student(
                name=s_data["name"],
                email=s_data["email"],
                course=s_data["course"],
                agent_id=agent.id
            )
            db.add(student)
            print(f"Student {s_data['name']} created")
    
    db.commit()
    print("\nDatabase seeding completed!")
    db.close()

if __name__ == "__main__":
    seed()
