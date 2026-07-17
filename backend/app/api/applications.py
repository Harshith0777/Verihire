from fastapi import APIRouter, Depends, HTTPException, Body
from sqlalchemy.orm import Session
from typing import List, Dict, Any, Optional
from app.database.connection import get_db
from app.models.all import User
from app.utils.deps import get_current_user
from app.services.applications_service import ApplicationsService

router = APIRouter()

@router.post("/")
def create_application(application_data: Dict[str, str] = Body(...), db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    if current_user.role != "candidate":
        raise HTTPException(status_code=403, detail="Only candidates can apply")
    job_id = application_data.get("job_id")
    if not job_id:
        raise HTTPException(status_code=400, detail="job_id is required")
    return ApplicationsService.create_application(db, job_id, current_user)

@router.get("/")
def get_applications(job_id: Optional[str] = None, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return ApplicationsService.get_applications(db, current_user, job_id)

@router.put("/{id}/status")
def update_application_status(id: str, status_data: Dict[str, str] = Body(...), db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    status = status_data.get("status")
    if not status:
        raise HTTPException(status_code=400, detail="status is required")
    return ApplicationsService.update_application_status(db, id, status, current_user)

@router.put("/candidate/{candidate_id}/job/{job_id}/status")
def update_application_status_by_candidate_and_job(candidate_id: str, job_id: str, status_data: Dict[str, str] = Body(...), db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    status = status_data.get("status")
    if not status:
        raise HTTPException(status_code=400, detail="status is required")
        
    from app.models.all import Application
    app = db.query(Application).filter(Application.candidate_id == candidate_id, Application.job_id == job_id).first()
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")
        
    return ApplicationsService.update_application_status(db, app.id, status, current_user)
