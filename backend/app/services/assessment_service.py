from sqlalchemy.orm import Session
from fastapi import HTTPException
from app.models.all import Job, Assessment, AssessmentAnswer, AssessmentConfig, IntegrityLog, AssessmentBlockAnswer, HiringReport, Evidence
from app.schemas.all import AssessmentGenerateRequest, AssessmentGenerateResponse, AssessmentSubmitRequest, AssessmentSubmitResponse, AssessmentConfigRequest, AssessmentConfigResponse, BlockSubmissionRequest, BlockSubmissionResponse, AssessmentFetchResponse, AssessmentSubmitAnswerRequest, AssessmentSubmitAnswerResponse, AssessmentFinishRequest, AssessmentFinishResponse, ThreeWhysChatRequest, ThreeWhysChatResponse
from datetime import datetime
from app.services.ai_service import AIService
import json

class AssessmentService:
    @staticmethod
    def generate_assessment(db: Session, request: AssessmentGenerateRequest):
        # Fetch Job to ensure it exists
        job = db.query(Job).filter(Job.id == request.job_id).first()
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")

        config = db.query(AssessmentConfig).filter(AssessmentConfig.job_id == request.job_id).first()
        if not config:
            raise HTTPException(status_code=404, detail="Assessment configuration not found for this job")

        # Create Assessment record
        assessment = Assessment(
            job_id=request.job_id,
            problem_statement=f"Assessment for {job.title} at {job.company}",
            requirements=["Complete all blocks", "Ensure code correctness", "Maintain academic integrity"]
        )
        db.add(assessment)
        db.commit()
        db.refresh(assessment)

        return AssessmentGenerateResponse(
            id=assessment.id,
            job_id=assessment.job_id,
            problem_statement=assessment.problem_statement,
            requirements=assessment.requirements
        )

    @staticmethod
    def three_whys_chat(request: ThreeWhysChatRequest):
        # Convert schema ChatMessage back to dict for the AIService
        history_dicts = [{"role": msg.role, "content": msg.content} for msg in request.conversation_history]
        response = AIService.respond_three_whys(request.core_skill, history_dicts, request.current_answer)
        return ThreeWhysChatResponse(response=response)

    @staticmethod
    def get_assessment(db: Session, assessment_id: str):
        # Allow looking up by assessment.id or job.id to be safe
        assessment = db.query(Assessment).filter((Assessment.id == assessment_id) | (Assessment.job_id == assessment_id)).first()
        if not assessment:
            # Fallback for MVP Demo so frontend doesn't crash
            return AssessmentFetchResponse(
                assessment_id=assessment_id,
                job_id="demo-job-id",
                problem_statement="Write a function to implement a rate limiter.",
                requirements=["Must be thread-safe", "Must use O(1) time complexity", "Should handle distributed environments"],
                blocks=[
                    {
                        "id": "1",
                        "type": "code_review",
                        "title": "PR Review: Authentication Service",
                        "config": {
                            "language": "Python",
                            "bad_code": "def login(username, password):\n    query = f\"SELECT * FROM users WHERE user='{username}' AND pass='{password}'\"\n    return db.execute(query)"
                        }
                    },
                    {
                        "id": "2",
                        "type": "rapid_fire",
                        "title": "Rapid-Fire: Python Concepts",
                        "config": { "tech_stack": "Python, FastAPI" }
                    },
                    {
                        "id": "3",
                        "type": "live_debugging",
                        "title": "Live Debugging: Rate Limiter",
                        "config": {
                            "language": "TypeScript",
                            "bad_code": "let counts = {};\nfunction rateLimit(ip) {\n  counts[ip] = counts[ip] + 1 || 1;\n  return counts[ip] < 10;\n}",
                            "expected_output": "Must handle concurrent requests and memory leaks."
                        }
                    }
                ]
            )
            
        config = db.query(AssessmentConfig).filter(AssessmentConfig.job_id == assessment.job_id).first()
        blocks = config.blocks if config else []
        
        return AssessmentFetchResponse(
            assessment_id=assessment.id,
            job_id=assessment.job_id,
            problem_statement=assessment.problem_statement,
            requirements=assessment.requirements,
            blocks=blocks
        )

    @staticmethod
    def submit_assessment_answer(db: Session, request: AssessmentSubmitAnswerRequest):
        # Save Answer
        answer = AssessmentBlockAnswer(
            assessment_id=request.assessment_id,
            block_id=request.question_id,
            candidate_id=request.candidate_id,
            answer=request.answer,
            telemetry=request.telemetry.model_dump()
        )
        db.add(answer)
        
        # Save Integrity Log
        tab_switches = request.telemetry.tab_switches
        locked_out = tab_switches > 3
        pasting_detected = request.telemetry.pasting_detected
        keystroke_variance = request.telemetry.keystroke_variance
        
        answer_str = str(request.answer).lower()
        honeypot_triggered = "blueberry" in answer_str or "red tractor" in answer_str

        assessment = db.query(Assessment).filter(Assessment.id == request.assessment_id).first()
        job_id = assessment.job_id if assessment else "unknown_job_id"

        log = IntegrityLog(
            candidate_id=request.candidate_id,
            job_id=job_id,
            block_id=request.question_id,
            tab_switches=tab_switches,
            locked_out=locked_out,
            honeypot_triggered=honeypot_triggered,
            pasting_detected=pasting_detected,
            keystroke_variance=keystroke_variance
        )
        db.add(log)
        db.commit()
        
        return AssessmentSubmitAnswerResponse(success=True)

    @staticmethod
    def finish_assessment(db: Session, request: AssessmentFinishRequest):
        assessment = db.query(Assessment).filter(Assessment.id == request.assessment_id).first()
        
        answers = db.query(AssessmentBlockAnswer).filter(
            AssessmentBlockAnswer.assessment_id == request.assessment_id,
            AssessmentBlockAnswer.candidate_id == request.candidate_id
        ).all()
        
        # Prepare answers for AI evaluation
        answers_payload = [
            {
                "question_id": ans.block_id,
                "answer": ans.answer
            } for ans in answers
        ]
        
        problem_statement = assessment.problem_statement if assessment else "General coding challenge."
        requirements = assessment.requirements if assessment else []
        
        # Call AI Service to evaluate
        try:
            evaluation = AIService.evaluate_assessment(problem_statement, requirements, answers_payload)
            tech_score = evaluation.get("technical_score", 0)
            evidence_text = evaluation.get("evidence", "No evidence provided.")
            strengths = evaluation.get("strengths", [])
            weaknesses = evaluation.get("weaknesses", [])
            hiring_rec = evaluation.get("hiring_recommendation", "Review Needed")
            confidence = evaluation.get("confidence", 0.5)
        except Exception as e:
            # Fallback if AI fails so candidate can still progress
            tech_score = 50.0
            evidence_text = "AI evaluation failed. Manual review required."
            strengths = []
            weaknesses = []
            hiring_rec = "Manual Review"
            confidence = 0.0

        # Calculate Integrity Score
        integrity_score = 100.0
        logs = db.query(IntegrityLog).filter(
            IntegrityLog.candidate_id == request.candidate_id,
            IntegrityLog.job_id == (assessment.job_id if assessment else "unknown_job_id")
        ).all()
        for log in logs:
            if log.pasting_detected: integrity_score -= 10
            if log.honeypot_triggered: integrity_score -= 50
            if log.tab_switches > 0: integrity_score -= (log.tab_switches * 2)
            if log.keystroke_variance and log.keystroke_variance < 0.05: integrity_score -= 10
            
        integrity_score = max(0.0, integrity_score)
        
        job_id = assessment.job_id if assessment else "default_job_id"
        
        report = HiringReport(
            candidate_id=request.candidate_id,
            job_id=job_id,
            recommendation=hiring_rec,
            confidence=confidence,
            verified_skills=strengths,
            skill_gaps=weaknesses,
            resume_reality_check="Based on AI evaluation of assessment answers.",
            decision_summary=evidence_text
        )
        db.add(report)
        
        evidence = Evidence(
            candidate_id=request.candidate_id,
            job_id=job_id,
            strengths=strengths,
            weaknesses=weaknesses,
            evidence_text=evidence_text,
            missing_evidence=[],
            interview_blueprint=["Focus on identified weaknesses.", "Dive deep into architectural decisions."]
        )
        db.add(evidence)
        
        # Update Application status to "interview" to reflect pipeline progress
        from app.models.all import Application
        app_record = db.query(Application).filter(
            Application.job_id == job_id,
            Application.candidate_id == request.candidate_id
        ).first()
        if app_record:
            app_record.status = "interview"
            
        db.commit()
        
        return AssessmentFinishResponse(
            technical_score=tech_score,
            evidence=evidence_text,
            strengths=strengths,
            weaknesses=weaknesses,
            integrity_score=integrity_score,
            hiring_recommendation=hiring_rec
        )