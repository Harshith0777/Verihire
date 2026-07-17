from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.models.all import User
from app.schemas.all import (
    AssessmentFetchResponse, AssessmentSubmitAnswerRequest,
    AssessmentSubmitAnswerResponse, AssessmentFinishRequest,
    AssessmentFinishResponse, AssessmentGenerateRequest, AssessmentGenerateResponse,
    ThreeWhysChatRequest, ThreeWhysChatResponse
)
from app.utils.deps import get_current_user
from app.services.assessment_service import AssessmentService

router = APIRouter()

@router.post("/generate", response_model=AssessmentGenerateResponse)
def generate_assessment(request: AssessmentGenerateRequest, db: Session = Depends(get_db)):
    return AssessmentService.generate_assessment(db, request)

@router.get("/{assessment_id}", response_model=AssessmentFetchResponse)
def get_assessment(assessment_id: str, db: Session = Depends(get_db)):
    return AssessmentService.get_assessment(db, assessment_id)

@router.post("/three-whys/chat", response_model=ThreeWhysChatResponse)
def three_whys_chat(request: ThreeWhysChatRequest):
    return AssessmentService.three_whys_chat(request)

@router.post("/submit", response_model=AssessmentSubmitAnswerResponse)
def submit_assessment(request: AssessmentSubmitAnswerRequest, db: Session = Depends(get_db)):
    # Alias for spec compliance
    return AssessmentService.submit_assessment_answer(db, request)

@router.post("/submit-answer", response_model=AssessmentSubmitAnswerResponse)
def submit_assessment_answer(request: AssessmentSubmitAnswerRequest, db: Session = Depends(get_db)):
    # Maintained for frontend compatibility
    return AssessmentService.submit_assessment_answer(db, request)

@router.post("/finish", response_model=AssessmentFinishResponse)
def finish_assessment(request: AssessmentFinishRequest, db: Session = Depends(get_db)):
    return AssessmentService.finish_assessment(db, request)