from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.models.all import User
from app.schemas.all import InterviewStartRequest, InterviewStartResponse, InterviewRespondRequest, InterviewRespondResponse
from app.utils.deps import get_current_user
from app.services.interview_service import InterviewService

router = APIRouter()

@router.post("/start", response_model=InterviewStartResponse)
def start_interview(request: InterviewStartRequest, db: Session = Depends(get_db)):
    # Add auth depending on requirements, omitted here for ease
    return InterviewService.start_interview(db, request)

@router.post("/respond", response_model=InterviewRespondResponse)
def respond_interview(request: InterviewRespondRequest, db: Session = Depends(get_db)):
    return InterviewService.respond_interview(db, request)