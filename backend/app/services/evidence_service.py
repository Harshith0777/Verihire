from sqlalchemy.orm import Session
from fastapi import HTTPException
from app.models.all import Candidate, Job, Evidence, ResumeAnalysis, Assessment, Interview
from app.schemas.all import EvidenceExtractRequest, EvidenceExtractResponse
from app.services.ai_service import AIService

class EvidenceService:
    @staticmethod
    def extract_evidence(db: Session, request: EvidenceExtractRequest):
        candidate = db.query(Candidate).filter(Candidate.id == request.candidate_id).first()
        job = db.query(Job).filter(Job.id == request.job_id).first()
        
        if not candidate:
            raise HTTPException(status_code=404, detail="Candidate not found")
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")
            
        resume_data = {}
        if candidate.resumes:
            resume = candidate.resumes[0]
            resume_analysis = db.query(ResumeAnalysis).filter(ResumeAnalysis.resume_id == resume.id).first()
            if resume_analysis:
                resume_data = {
                    "skills": resume_analysis.extracted_skills,
                    "experience": resume_analysis.experience
                }
                
        assessment_data = {}
        if candidate.assessment_answers:
            answer = candidate.assessment_answers[-1]
            assessment = db.query(Assessment).filter(Assessment.id == answer.assessment_id).first()
            assessment_data = {
                "problem": assessment.problem_statement if assessment else "",
                "code": getattr(answer, 'candidate_code', ''),
                "score": getattr(answer, 'score', 0)
            }
            
        interview_data = {}
        if candidate.interviews:
            interview = candidate.interviews[-1]
            interview_data = {
                "questions": interview.ai_questions,
                "responses": getattr(interview, 'candidate_responses', [])
            }
            
        try:
            ai_data = AIService.extract_evidence(
                job.description, 
                resume_data, 
                assessment_data, 
                interview_data
            )
        except Exception:
            ai_data = {}
            
        evidence = Evidence(
            candidate_id=candidate.id,
            job_id=job.id,
            strengths=ai_data.get("strengths", []),
            weaknesses=ai_data.get("weaknesses", []),
            evidence_text=ai_data.get("evidence_text", ""),
            missing_evidence=ai_data.get("missing_evidence", []),
            interview_blueprint=ai_data.get("interview_blueprint", [])
        )
        
        db.add(evidence)
        db.commit()
        db.refresh(evidence)
        
        return EvidenceExtractResponse(
            strengths=evidence.strengths,
            weaknesses=evidence.weaknesses,
            evidence_text=evidence.evidence_text,
            missing_evidence=evidence.missing_evidence,
            interview_blueprint=evidence.interview_blueprint
        )