from sqlalchemy import Column, String, Boolean, DateTime, ForeignKey, Text, JSON, Float, Integer
from sqlalchemy.orm import relationship
import uuid
from datetime import datetime
from app.database.connection import Base

class User(Base):
    __tablename__ = "users"
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    role = Column(String, nullable=False) # 'recruiter' or 'candidate'
    full_name = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    jobs = relationship("Job", back_populates="recruiter", foreign_keys="[Job.recruiter_id]")
    candidate_profile = relationship("Candidate", back_populates="user", uselist=False)

class Candidate(Base):
    __tablename__ = "candidates"
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String, ForeignKey("users.id"), nullable=False, unique=True)
    user = relationship("User", back_populates="candidate_profile")
    resumes = relationship("Resume", back_populates="candidate")
    assessment_answers = relationship("AssessmentAnswer", back_populates="candidate")
    evidence_records = relationship("Evidence", back_populates="candidate")
    interviews = relationship("Interview", back_populates="candidate")
    reports = relationship("HiringReport", back_populates="candidate")
    applications = relationship("Application", back_populates="candidate")

class Job(Base):
    __tablename__ = "jobs"
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    recruiter_id = Column(String, ForeignKey("users.id"), nullable=False)
    title = Column(String, nullable=False)
    company = Column(String, nullable=False)
    location = Column(String, nullable=False)
    employment_type = Column(String, nullable=False)
    experience_level = Column(String, nullable=False)
    tech_stack = Column(JSON, default=list) 
    description = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    status = Column(String, default="draft")
    
    recruiter = relationship("User", back_populates="jobs")
    analysis = relationship("JobAnalysis", back_populates="job", uselist=False)
    assessments = relationship("Assessment", back_populates="job")
    applications = relationship("Application", back_populates="job")


class JobAnalysis(Base):
    __tablename__ = "job_analysis"
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    job_id = Column(String, ForeignKey("jobs.id"), nullable=False, unique=True)
    required_skills = Column(JSON, default=list)
    experience = Column(String, nullable=True)
    difficulty = Column(String, nullable=True)
    responsibilities = Column(JSON, default=list)
    job = relationship("Job", back_populates="analysis")

class Resume(Base):
    __tablename__ = "resumes"
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    candidate_id = Column(String, ForeignKey("candidates.id"), nullable=False)
    resume_url = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    candidate = relationship("Candidate", back_populates="resumes")
    analysis = relationship("ResumeAnalysis", back_populates="resume", uselist=False)

class ResumeAnalysis(Base):
    __tablename__ = "resume_analysis"
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    resume_id = Column(String, ForeignKey("resumes.id"), nullable=False, unique=True)
    job_id = Column(String, ForeignKey("jobs.id"), nullable=True)
    extracted_skills = Column(JSON, default=list)
    projects = Column(JSON, default=list)
    experience = Column(JSON, default=list)
    education = Column(JSON, default=list)
    github_url = Column(String, nullable=True)
    portfolio_url = Column(String, nullable=True)
    match_score = Column(Float, nullable=True)
    missing_skills = Column(JSON, default=list)
    strengths = Column(JSON, default=list)
    weaknesses = Column(JSON, default=list)
    resume = relationship("Resume", back_populates="analysis")

class Assessment(Base):
    __tablename__ = "assessments"
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    job_id = Column(String, ForeignKey("jobs.id"), nullable=False)
    problem_statement = Column(Text, nullable=False)
    requirements = Column(JSON, default=list)
    job = relationship("Job", back_populates="assessments")
    answers = relationship("AssessmentAnswer", back_populates="assessment")

class AssessmentAnswer(Base):
    __tablename__ = "assessment_answers"
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    assessment_id = Column(String, ForeignKey("assessments.id"), nullable=False)
    candidate_id = Column(String, ForeignKey("candidates.id"), nullable=False)
    candidate_code = Column(Text, nullable=False)
    completed_at = Column(DateTime, default=datetime.utcnow)
    score = Column(Float, nullable=True)
    assessment = relationship("Assessment", back_populates="answers")
    candidate = relationship("Candidate", back_populates="assessment_answers")

class Evidence(Base):
    __tablename__ = "evidence"
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    candidate_id = Column(String, ForeignKey("candidates.id"), nullable=False)
    job_id = Column(String, ForeignKey("jobs.id"), nullable=False)
    strengths = Column(JSON, default=list)
    weaknesses = Column(JSON, default=list)
    evidence_text = Column(Text, nullable=False)
    missing_evidence = Column(JSON, default=list)
    interview_blueprint = Column(JSON, default=list)
    candidate = relationship("Candidate", back_populates="evidence_records")

class Interview(Base):
    __tablename__ = "interviews"
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    job_id = Column(String, ForeignKey("jobs.id"), nullable=False)
    candidate_id = Column(String, ForeignKey("candidates.id"), nullable=False)
    status = Column(String, default="pending")
    started_at = Column(DateTime, nullable=True)
    completed_at = Column(DateTime, nullable=True)
    ai_questions = Column(JSON, default=list)
    candidate_responses = Column(JSON, default=list)
    candidate = relationship("Candidate", back_populates="interviews")

class HiringReport(Base):
    __tablename__ = "hiring_reports"
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    candidate_id = Column(String, ForeignKey("candidates.id"), nullable=False)
    job_id = Column(String, ForeignKey("jobs.id"), nullable=False)
    recommendation = Column(String, nullable=False)
    confidence = Column(Float, nullable=False)
    verified_skills = Column(JSON, default=list)
    skill_gaps = Column(JSON, default=list)
    resume_reality_check = Column(Text, nullable=True)
    decision_summary = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    candidate = relationship("Candidate", back_populates="reports")

class AssessmentConfig(Base):
    __tablename__ = "assessment_configs"
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    job_id = Column(String, ForeignKey("jobs.id"), nullable=False, unique=True)
    blocks = Column(JSON, default=list) # Array of block configs
    created_at = Column(DateTime, default=datetime.utcnow)
    job = relationship("Job")

class AssessmentBlockAnswer(Base):
    __tablename__ = "assessment_block_answers"
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    assessment_id = Column(String, nullable=False)
    block_id = Column(String, nullable=False)
    candidate_id = Column(String, nullable=False)
    answer = Column(JSON, nullable=True)
    telemetry = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class IntegrityLog(Base):
    __tablename__ = "integrity_logs"
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    candidate_id = Column(String, ForeignKey("candidates.id"), nullable=False)
    job_id = Column(String, ForeignKey("jobs.id"), nullable=False)
    block_id = Column(String, nullable=True) # Which block this occurred in
    tab_switches = Column(Integer, default=0)
    locked_out = Column(Boolean, default=False)
    honeypot_triggered = Column(Boolean, default=False)
    pasting_detected = Column(Boolean, default=False)
    keystroke_variance = Column(Float, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    candidate = relationship("Candidate")

class Application(Base):
    __tablename__ = "applications"
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    job_id = Column(String, ForeignKey("jobs.id"), nullable=False)
    candidate_id = Column(String, ForeignKey("candidates.id"), nullable=False)
    status = Column(String, default="applied") # applied, assessment_pending, assessment_completed, interviewing, evaluated, hired, rejected
    created_at = Column(DateTime, default=datetime.utcnow)
    
    job = relationship("Job", back_populates="applications")
    candidate = relationship("Candidate", back_populates="applications")
