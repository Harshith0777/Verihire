from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.schemas.all import ReportFetchResponse
from app.services.report_service import ReportService

router = APIRouter()

@router.get("/{candidate_id}", response_model=ReportFetchResponse)
def get_report(candidate_id: str, job_id: str = None, db: Session = Depends(get_db)):
    # Auth omitted for simplicity, but could be added via Depends(get_current_user)
    return ReportService.get_report(db, candidate_id, job_id)