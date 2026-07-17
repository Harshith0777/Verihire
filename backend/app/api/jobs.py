from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database.connection import get_db
from app.models.all import User, Job
from app.schemas.all import JobCreate, JobResponse
from app.utils.deps import get_current_user
import json

router = APIRouter()

@router.post("/", response_model=JobResponse)
def create_job(job: JobCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    if current_user.role != "recruiter":
        raise HTTPException(status_code=403, detail="Only recruiters can create jobs")
    
    # Mock AI Processing for Job Requirements (Replace with actual AI call in services/ai)
    required_skills = job.tech_stack if job.tech_stack else ["Python", "React"]
    preferred_skills = ["AWS", "Docker"]
    responsibilities = ["Develop web apps", "Collaborate with team"]
    
    new_job = Job(
        recruiter_id=current_user.id,
        title=job.title,
        company=job.company,
        location=job.location,
        employment_type=job.employment_type,
        experience_level=job.experience_level,
        tech_stack=job.tech_stack,
        description=job.description,
        required_skills=required_skills,
        preferred_skills=preferred_skills,
        responsibilities=responsibilities
    )
    
    db.add(new_job)
    db.commit()
    db.refresh(new_job)
    return new_job

@router.get("/", response_model=List[JobResponse])
def get_jobs(db: Session = Depends(get_db)):
    jobs = db.query(Job).filter(Job.is_active == True).all()
    return jobs
