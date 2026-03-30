from app.database import SessionLocal
from app import models
from app.auth import get_password_hash
from datetime import datetime, timedelta
import random

def update_database():
    print("Updating database with sample data...")
    db = SessionLocal()
    
    # Check existing admin
    admin = db.query(models.User).filter(models.User.email == "admin@amka.com").first()
    if not admin:
        admin = models.User(
            name="System Administrator",
            email="admin@amka.com",
            password_hash=get_password_hash("admin123"),
            role=models.UserRole.ADMIN,
            is_active=True
        )
        db.add(admin)
        print("Admin created")
    
    # Check existing agent
    agent = db.query(models.User).filter(models.User.email == "agent@amka.com").first()
    if not agent:
        agent = models.User(
            name="John Smith",
            email="agent@amka.com",
            password_hash=get_password_hash("agent123"),
            role=models.UserRole.AGENT,
            is_active=True,
            company="Global Edu Solutions",
            total_commission=25000
        )
        db.add(agent)
        print("Agent created")
    
    # Add more agents
    agents_data = [
        {"name": "Sarah Johnson", "email": "sarah@amka.com", "company": "Study Abroad Pro", "commission": 15000},
        {"name": "Mike Wilson", "email": "mike@amka.com", "company": "EduPath Consulting", "commission": 8000},
    ]
    
    for a_data in agents_data:
        existing = db.query(models.User).filter(models.User.email == a_data["email"]).first()
        if not existing:
            new_agent = models.User(
                name=a_data["name"],
                email=a_data["email"],
                password_hash=get_password_hash("agent123"),
                role=models.UserRole.AGENT,
                is_active=True,
                company=a_data["company"],
                total_commission=a_data["commission"]
            )
            db.add(new_agent)
            print(f"Agent {a_data['name']} created")
    
    # Add more students with various statuses
    students_data = [
        # Approved students
        {"name": "Rahul Sharma", "email": "rahul@example.com", "course": "B.Sc. Nursing", "status": "approved", "agent_email": "agent@amka.com"},
        {"name": "Priya Verma", "email": "priya@example.com", "course": "MBA", "status": "approved", "agent_email": "agent@amka.com"},
        {"name": "Amit Patel", "email": "amit@example.com", "course": "Computer Science", "status": "approved", "agent_email": "sarah@amka.com"},
        
        # Under review students
        {"name": "Neha Gupta", "email": "neha@example.com", "course": "B.Com", "status": "under_review", "agent_email": "agent@amka.com"},
        {"name": "Vikram Singh", "email": "vikram@example.com", "course": "B.Sc. Nursing", "status": "under_review", "agent_email": "sarah@amka.com"},
        {"name": "Anjali Mehta", "email": "anjali@example.com", "course": "MBA", "status": "under_review", "agent_email": "mike@amka.com"},
        
        # Submitted students
        {"name": "Rohan Desai", "email": "rohan@example.com", "course": "Computer Science", "status": "submitted", "agent_email": "agent@amka.com"},
        {"name": "Sneha Kapoor", "email": "sneha@example.com", "course": "B.Sc. Nursing", "status": "submitted", "agent_email": "sarah@amka.com"},
        
        # Pending students
        {"name": "Kunal Sharma", "email": "kunal@example.com", "course": "MBA", "status": "pending", "agent_email": "agent@amka.com"},
        {"name": "Divya Patel", "email": "divya@example.com", "course": "Computer Science", "status": "pending", "agent_email": "mike@amka.com"},
        
        # Rejected students
        {"name": "Manish Gupta", "email": "manish@example.com", "course": "B.Com", "status": "rejected", "agent_email": "agent@amka.com"},
        {"name": "Pooja Singh", "email": "pooja@example.com", "course": "B.Sc. Nursing", "status": "rejected", "agent_email": "sarah@amka.com"},
        
        # Enrolled students
        {"name": "Rajesh Kumar", "email": "rajesh@example.com", "course": "MBA", "status": "enrolled", "agent_email": "agent@amka.com"},
        {"name": "Sunita Reddy", "email": "sunita@example.com", "course": "Computer Science", "status": "enrolled", "agent_email": "mike@amka.com"},
    ]
    
    # Create agent lookup
    agents = db.query(models.User).filter(models.User.role == models.UserRole.AGENT).all()
    agent_dict = {a.email: a.id for a in agents}
    
    # Convert status string to enum
    status_map = {
        "pending": models.StudentStatus.PENDING,
        "submitted": models.StudentStatus.SUBMITTED,
        "under_review": models.StudentStatus.UNDER_REVIEW,
        "approved": models.StudentStatus.APPROVED,
        "rejected": models.StudentStatus.REJECTED,
        "enrolled": models.StudentStatus.ENROLLED
    }
    
    for s_data in students_data:
        existing = db.query(models.Student).filter(models.Student.email == s_data["email"]).first()
        if not existing:
            agent_id = agent_dict.get(s_data["agent_email"])
            student = models.Student(
                name=s_data["name"],
                email=s_data["email"],
                course=s_data["course"],
                status=status_map.get(s_data["status"], models.StudentStatus.PENDING),
                agent_id=agent_id,
                application_date=datetime.now() - timedelta(days=random.randint(1, 30))
            )
            db.add(student)
            print(f"Student {s_data['name']} created (Status: {s_data['status']})")
    
    db.commit()
    
    # Show summary
    print("\n" + "="*50)
    print("DATABASE SUMMARY")
    print("="*50)
    users_count = db.query(models.User).count()
    students_count = db.query(models.Student).count()
    approved_count = db.query(models.Student).filter(models.Student.status == models.StudentStatus.APPROVED).count()
    pending_count = db.query(models.Student).filter(models.Student.status == models.StudentStatus.PENDING).count()
    under_review_count = db.query(models.Student).filter(models.Student.status == models.StudentStatus.UNDER_REVIEW).count()
    submitted_count = db.query(models.Student).filter(models.Student.status == models.StudentStatus.SUBMITTED).count()
    rejected_count = db.query(models.Student).filter(models.Student.status == models.StudentStatus.REJECTED).count()
    enrolled_count = db.query(models.Student).filter(models.Student.status == models.StudentStatus.ENROLLED).count()
    
    print(f"\nUsers: {users_count}")
    print(f"Students: {students_count}")
    print(f"   - Approved: {approved_count}")
    print(f"   - Enrolled: {enrolled_count}")
    print(f"   - Under Review: {under_review_count}")
    print(f"   - Submitted: {submitted_count}")
    print(f"   - Pending: {pending_count}")
    print(f"   - Rejected: {rejected_count}")
    
    db.close()
    print("\nDatabase update completed!")

if __name__ == "__main__":
    update_database()
