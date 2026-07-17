from sqlalchemy.orm import Session
from fastapi import HTTPException
import json
from app.models.all import Candidate, Resume, ResumeAnalysis, Job
from app.schemas.all import ResumeUploadResponse, ResumeMatchRequest, ResumeMatchResponse
from app.services.ai_service import AIService

class ResumeService:
    @staticmethod
    def upload_resume(db: Session, candidate_id: str):
        # We simulate the file upload process and just take candidate_id.
        # In a real app we'd upload the file and get a URL, and extract text.
        candidate = db.query(Candidate).filter(Candidate.id == candidate_id).first()
        if not candidate:
            raise HTTPException(status_code=404, detail="Candidate not found")
        
        # Mock resume URL & Text Extraction
        mock_url = f"https://storage.example.com/resumes/{candidate.id}.pdf"
        mock_resume_text = "I am a software engineer with 5 years of experience in Python, FastAPI, and React."
        
        resume = Resume(
            candidate_id=candidate.id,
            resume_url=mock_url
        )
        db.add(resume)
        db.commit()
        db.refresh(resume)
        
        # Actual AI Extraction
        try:
            ai_data = AIService.analyze_resume(mock_resume_text)
        except Exception:
            ai_data = {}
        
        analysis = ResumeAnalysis(
            resume_id=resume.id,
            extracted_skills=ai_data.get("extracted_skills", []),
            projects=ai_data.get("projects", []),
            experience=ai_data.get("experience", []),
            education=ai_data.get("education", []),
            github_url=ai_data.get("github_url"),
            portfolio_url=ai_data.get("portfolio_url")
        )
        db.add(analysis)
        db.commit()
        db.refresh(analysis)
        
        return ResumeUploadResponse(
            id=resume.id,
            candidate_id=candidate.id,
            resume_url=resume.resume_url,
            skills=analysis.extracted_skills,
            projects=analysis.projects,
            experience=analysis.experience,
            education=analysis.education,
            github_url=analysis.github_url,
            portfolio_url=analysis.portfolio_url
        )

    @staticmethod
    def match_resume(db: Session, request: ResumeMatchRequest):
        job = db.query(Job).filter(Job.id == request.job_id).first()
        resume = db.query(Resume).filter(Resume.id == request.resume_id).first()
        
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")
        if not resume:
            raise HTTPException(status_code=404, detail="Resume not found")
            
        analysis = db.query(ResumeAnalysis).filter(ResumeAnalysis.resume_id == resume.id).first()
        
        if not analysis:
            raise HTTPException(status_code=400, detail="Resume has not been analyzed yet")
            
        # Get AI Match
        resume_data = {
            "skills": analysis.extracted_skills,
            "experience": analysis.experience,
            "education": analysis.education,
            "projects": analysis.projects
        }
        try:
            match_result = AIService.match_resume(resume_data, job.description)
        except Exception:
            match_result = {}
        
        # Update ResumeAnalysis with matched job
        analysis.job_id = job.id
        analysis.match_score = match_result.get("match_score", 50.0)
        analysis.missing_skills = match_result.get("missing_skills", [])
        analysis.strengths = match_result.get("strengths", [])
        analysis.weaknesses = match_result.get("weaknesses", [])
        db.commit()
        
        return ResumeMatchResponse(
            match_percentage=analysis.match_score,
            missing_skills=analysis.missing_skills,
            strengths=analysis.strengths,
            weaknesses=analysis.weaknesses
        )