from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import auth, students, agents, payments, dashboard
from .database import engine, Base

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="AMKA EduLink API", version="1.0.0")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(students.router)
app.include_router(agents.router)
app.include_router(payments.router)
app.include_router(dashboard.router)

@app.get("/")
def root():
    return {"message": "AMKA EduLink API", "status": "running"}

@app.get("/health")
def health():
    return {"status": "healthy"}
