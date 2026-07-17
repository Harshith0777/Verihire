from sqlalchemy.orm import Session
from fastapi import HTTPException
from app.models.all import Job, JobAnalysis, User, AssessmentConfig
from app.schemas.all import JobCreate, JobAnalyzeRequest, JobAnalyzeResponse
from app.services.ai_service import AIService
import uuid
import json

class JobsService:
    @staticmethod
    def analyze_job(request: JobAnalyzeRequest) -> JobAnalyzeResponse:
        # Call AI Service to get the analysis
        analysis_data = AIService.analyze_job(
            title=request.job_title,
            company=request.company,
            experience=request.experience,
            description=request.job_description
        )
        
        # Parse it into our Pydantic schema
        return JobAnalyzeResponse(
            skills=analysis_data.get("skills", []),
            experience=analysis_data.get("experience", request.experience),
            difficulty=analysis_data.get("difficulty", "Intermediate"),
            responsibilities=analysis_data.get("responsibilities", []),
            assessmentBlueprint=analysis_data.get("assessmentBlueprint", []),
            interviewBlueprint=analysis_data.get("interviewBlueprint", []),
            evaluationCriteria=analysis_data.get("evaluationCriteria", [])
        )

    @staticmethod
    def create_job(db: Session, job: dict, current_user: User):
        # We assume `job` dictionary has all the necessary fields since the frontend sends it.
        # It should contain job details and the generated blueprints.
        new_job = Job(
            recruiter_id=current_user.id,
            title=job.get("title", "Untitled Job"),
            company=job.get("company", "Unknown"),
            location=job.get("location", "Remote"),
            employment_type=job.get("employment_type", "Full Time"),
            experience_level=job.get("experience_level", "Mid"),
            tech_stack=job.get("skills", []),
            description=job.get("description", "")
        )
        db.add(new_job)
        db.commit()
        db.refresh(new_job)

        # Save JobAnalysis
        analysis = JobAnalysis(
            job_id=new_job.id,
            required_skills=job.get("skills", []),
            experience=job.get("experience_level", ""),
            difficulty=job.get("difficulty", "Intermediate"),
            responsibilities=job.get("responsibilities", [])
        )
        db.add(analysis)

        # Save AssessmentConfig (which holds the blueprint)
        assessment_config = AssessmentConfig(
            job_id=new_job.id,
            blocks=job.get("assessmentBlueprint", [])
        )
        db.add(assessment_config)
        
        db.commit()
        db.refresh(new_job)
        return new_job

    @staticmethod
    def get_jobs(db: Session, recruiter_id: str = None):
        query = db.query(Job)
        if recruiter_id:
            query = query.filter(Job.recruiter_id == recruiter_id)
        return query.order_by(Job.created_at.desc()).all()

    @staticmethod
    def get_public_jobs(db: Session):
        return db.query(Job).filter(Job.status == "published").order_by(Job.created_at.desc()).all()

    @staticmethod
    def get_job(db: Session, job_id: str):
        job = db.query(Job).filter(Job.id == job_id).first()
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")
        
        # We need to return complete pipeline
        analysis = db.query(JobAnalysis).filter(JobAnalysis.job_id == job_id).first()
        assessment_config = db.query(AssessmentConfig).filter(AssessmentConfig.job_id == job_id).first()
        
        job_dict = {
            "id": job.id,
            "title": job.title,
            "company": job.company,
            "location": job.location,
            "employment_type": job.employment_type,
            "experience_level": job.experience_level,
            "tech_stack": job.tech_stack,
            "description": job.description,
            "status": job.status,
            "analysis": None,
            "assessmentBlueprint": []
        }
        
        if analysis:
            job_dict["analysis"] = {
                "skills": analysis.required_skills,
                "experience": analysis.experience,
                "difficulty": analysis.difficulty,
                "responsibilities": analysis.responsibilities
            }
        
        if assessment_config:
            job_dict["assessmentBlueprint"] = assessment_config.blocks
            
        return job_dict
        
    @staticmethod
    def update_job_status(db: Session, job_id: str, status: str, current_user: User):
        job = db.query(Job).filter(Job.id == job_id).first()
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")
        if job.recruiter_id != current_user.id:
            raise HTTPException(status_code=403, detail="Not authorized to update this job")
            
        if status not in ["draft", "published", "closed"]:
            raise HTTPException(status_code=400, detail="Invalid status")
            
        job.status = status
        db.commit()
        db.refresh(job)
        return {"message": f"Job status updated to {status}", "job": job}