from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.models.all import User
from app.schemas.all import EvidenceExtractRequest, EvidenceExtractResponse
from app.utils.deps import get_current_user
from app.services.evidence_service import EvidenceService

router = APIRouter()

@router.post("/extract", response_model=EvidenceExtractResponse)
def extract_evidence(request: EvidenceExtractRequest, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    if current_user.role != "recruiter":
        raise HTTPException(status_code=403, detail="Only recruiters can extract evidence")
    return EvidenceService.extract_evidence(db, request)