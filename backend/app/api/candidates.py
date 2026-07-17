from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.database.connection import get_db
from app.models.all import Candidate, ResumeAnalysis, HiringReport, Job, Interview
from app.schemas.all import CandidateListResponse

router = APIRouter()

@router.get("/", response_model=List[CandidateListResponse])
def get_all_candidates(db: Session = Depends(get_db)):
    candidates = db.query(Candidate).all()
    results = []
    
    for c in candidates:
        # Determine current status
        status = "Applied"
        match_score = 0.0
        role = "Unknown Role"
        
        from app.models.all import Application
        app = db.query(Application).filter(Application.candidate_id == c.id).order_by(Application.created_at.desc()).first()
        if app:
            if app.status == "evaluated":
                status = "Evaluation Complete"
            elif app.status == "interview":
                status = "Interviewing"
            elif app.status == "assessment":
                status = "Assessment in Progress"
            else:
                status = app.status.capitalize()
                
            if app.job:
                role = app.job.title
                
            # If resume was analyzed, update match score
            if c.resumes:
                analysis = db.query(ResumeAnalysis).filter(ResumeAnalysis.resume_id == c.resumes[-1].id).first()
                if analysis:
                    match_score = analysis.match_score
        
        results.append(CandidateListResponse(
            id=c.id,
            name=c.user.full_name if c.user else "Unknown Candidate",
            role=role,
            match_score=match_score,
            status=status,
            applied="Today", # Mock date
            avatar=f"https://i.pravatar.cc/150?u={c.id}",
            job_id=app.job_id if app else None
        ))
        
    # If no candidates in DB yet, return mock for demo
    if not results:
        results = [
            CandidateListResponse(
                id="demo-candidate-id",
                name="Jane Doe (Demo)",
                role="Senior Full Stack AI Engineer",
                match_score=96,
                status="Action Required",
                applied="Today",
                avatar="https://i.pravatar.cc/150?u=jane"
            )
        ]
        
    return results
