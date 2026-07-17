from sqlalchemy.orm import Session
from fastapi import HTTPException
from app.models.all import Job, Interview, Candidate, HiringReport
from app.schemas.all import InterviewStartRequest, InterviewStartResponse, InterviewRespondRequest, InterviewRespondResponse
from datetime import datetime
from app.services.ai_service import AIService
import json

class InterviewService:
    @staticmethod
    def start_interview(db: Session, request: InterviewStartRequest):
        candidate = db.query(Candidate).filter(Candidate.id == request.candidate_id).first()
        job = db.query(Job).filter(Job.id == request.job_id).first()
        report = db.query(HiringReport).filter(
            HiringReport.candidate_id == request.candidate_id,
            HiringReport.job_id == request.job_id
        ).first()
        
        job_details = f"Title: {job.title} | Tech Stack: {job.tech_stack}" if job else "General technical role."
        assessment_report = report.decision_summary if report else "No assessment report available."

        first_question = AIService.start_interview(job_details, assessment_report)

        interview = Interview(
            job_id=request.job_id,
            candidate_id=request.candidate_id,
            status="in_progress",
            started_at=datetime.utcnow(),
            ai_questions=[first_question],
            candidate_responses=[]
        )
        db.add(interview)
        db.commit()
        db.refresh(interview)
        
        return InterviewStartResponse(
            interview_id=interview.id,
            question=first_question
        )

    @staticmethod
    def respond_interview(db: Session, request: InterviewRespondRequest):
        interview = db.query(Interview).filter(Interview.id == request.interview_id).first()
        if not interview:
            raise HTTPException(status_code=404, detail="Interview not found")
            
        # Add response
        current_responses = list(interview.candidate_responses) if interview.candidate_responses else []
        current_responses.append(request.answer)
        interview.candidate_responses = current_responses
        
        job = db.query(Job).filter(Job.id == interview.job_id).first()
        job_details = f"Title: {job.title} | Tech Stack: {job.tech_stack}" if job else "General technical role."
        
        history = ""
        questions = interview.ai_questions
        for i in range(len(current_responses)):
            history += f"Q: {questions[i]}\nA: {current_responses[i]}\n\n"

        next_q_text = AIService.respond_interview(job_details, history, request.answer)

        if next_q_text.strip() == "INTERVIEW_COMPLETE":
            interview.status = "completed"
            interview.completed_at = datetime.utcnow()
            
            # Update Application status to "evaluated"
            from app.models.all import Application
            app_record = db.query(Application).filter(
                Application.job_id == interview.job_id,
                Application.candidate_id == interview.candidate_id
            ).first()
            if app_record:
                app_record.status = "evaluated"
                
            db.commit()
            return InterviewRespondResponse(
                next_question=None,
                is_complete=True
            )
        else:
            current_questions = list(interview.ai_questions)
            current_questions.append(next_q_text)
            interview.ai_questions = current_questions
            db.commit()
            
            return InterviewRespondResponse(
                next_question=next_q_text,
                is_complete=False
            )