from fastapi import APIRouter, Depends, HTTPException, Body
from sqlalchemy.orm import Session
from typing import List, Dict, Any
from app.database.connection import get_db
from app.models.all import User
from app.schemas.all import JobResponse, JobAnalyzeRequest, JobAnalyzeResponse
from app.utils.deps import get_current_user
from app.services.jobs_service import JobsService

router = APIRouter()

@router.post("/analyze", response_model=JobAnalyzeResponse)
def analyze_job(request: JobAnalyzeRequest, current_user: User = Depends(get_current_user)):
    if current_user.role != "recruiter":
        raise HTTPException(status_code=403, detail="Only recruiters can analyze jobs")
    return JobsService.analyze_job(request)

@router.post("/")
def create_job(job: Dict[str, Any] = Body(...), db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    if current_user.role != "recruiter":
        raise HTTPException(status_code=403, detail="Only recruiters can create jobs")
    return JobsService.create_job(db, job, current_user)

@router.get("/")
def get_jobs(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    if current_user.role == "recruiter":
        return JobsService.get_jobs(db, current_user.id)
    return JobsService.get_jobs(db)

@router.get("/public")
def get_public_jobs(db: Session = Depends(get_db)):
    return JobsService.get_public_jobs(db)

@router.get("/{id}")
def get_job(id: str, db: Session = Depends(get_db)):
    return JobsService.get_job(db, id)

@router.put("/{id}/status")
def update_job_status(id: str, status_data: Dict[str, str] = Body(...), db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    if current_user.role != "recruiter":
        raise HTTPException(status_code=403, detail="Only recruiters can update jobs")
    return JobsService.update_job_status(db, id, status_data.get("status"), current_user)

@router.delete("/{id}")
def delete_job(id: str, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    if current_user.role != "recruiter":
        raise HTTPException(status_code=403, detail="Only recruiters can delete jobs")
    return JobsService.delete_job(db, id, current_user)