from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.models.all import User, Candidate
from app.schemas.all import ResumeUploadResponse, ResumeMatchRequest, ResumeMatchResponse
from app.utils.deps import get_current_user
from app.services.resume_service import ResumeService

router = APIRouter()

@router.post("/upload", response_model=ResumeUploadResponse)
def upload_resume(file: UploadFile = File(None), current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    candidate = db.query(Candidate).filter(Candidate.user_id == current_user.id).first()
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate profile not found")
    return ResumeService.upload_resume(db, str(candidate.id))

@router.post("/match", response_model=ResumeMatchResponse)
def match_resume(request: ResumeMatchRequest, db: Session = Depends(get_db)):
    return ResumeService.match_resume(db, request)