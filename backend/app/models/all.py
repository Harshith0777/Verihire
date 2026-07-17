from sqlalchemy import Column, String, Boolean, DateTime, ForeignKey, Text, JSON, Float, Integer
from sqlalchemy.dialects.postgresql import UUID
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
    
    # Relationships
    jobs = relationship("Job", back_populates="recruiter", foreign_keys="[Job.recruiter_id]")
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
    tech_stack = Column(JSON, default=list) # List of skills
    description = Column(Text, nullable=False)
    
    # AI Extracted Fields
    required_skills = Column(JSON, default=list)
    preferred_skills = Column(JSON, default=list)
    responsibilities = Column(JSON, default=list)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    is_active = Column(Boolean, default=True)
    
    recruiter = relationship("User", back_populates="jobs")
    applications = relationship("Application", back_populates="job")

class Application(Base):
    __tablename__ = "applications"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    job_id = Column(String, ForeignKey("jobs.id"), nullable=False)
    candidate_id = Column(String, ForeignKey("users.id"), nullable=False)
    resume_url = Column(String)
    github_url = Column(String)
    portfolio_url = Column(String)
    
    # AI Analysis Results
    extracted_skills = Column(JSON, default=list)
    projects = Column(JSON, default=list)
    experience = Column(JSON, default=list)
    resume_match_score = Column(Float, nullable=True)
    
    status = Column(String, default="applied") # applied, analyzing, assessment, interviewing, completed, reviewed
    created_at = Column(DateTime, default=datetime.utcnow)
    
    job = relationship("Job", back_populates="applications")
    candidate = relationship("User", back_populates="applications")
    assessment = relationship("Assessment", back_populates="application", uselist=False)
    interview = relationship("InterviewSession", back_populates="application", uselist=False)
    hiring_report = relationship("HiringReport", back_populates="application", uselist=False)

class Assessment(Base):
    __tablename__ = "assessments"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    application_id = Column(String, ForeignKey("applications.id"), nullable=False)
    
    problem_statement = Column(Text, nullable=False)
    requirements = Column(JSON, default=list)
    
    candidate_code = Column(Text, nullable=True)
    completed_at = Column(DateTime, nullable=True)
    score = Column(Float, nullable=True)
    
    application = relationship("Application", back_populates="assessment")

class InterviewSession(Base):
    __tablename__ = "interview_sessions"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    application_id = Column(String, ForeignKey("applications.id"), nullable=False)
    
    status = Column(String, default="pending") # pending, in_progress, completed
    started_at = Column(DateTime, nullable=True)
    completed_at = Column(DateTime, nullable=True)
    
    application = relationship("Application", back_populates="interview")
    responses = relationship("InterviewResponse", back_populates="session")

class InterviewResponse(Base):
    __tablename__ = "interview_responses"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    session_id = Column(String, ForeignKey("interview_sessions.id"), nullable=False)
    
    ai_question = Column(Text, nullable=False)
    candidate_answer = Column(Text, nullable=True)
    sequence_number = Column(Integer, nullable=False)
    
    session = relationship("InterviewSession", back_populates="responses")

class HiringReport(Base):
    __tablename__ = "hiring_reports"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    application_id = Column(String, ForeignKey("applications.id"), nullable=False)
    
    resume_match = Column(Float, nullable=False)
    technical_skills = Column(Float, nullable=False)
    reasoning = Column(Float, nullable=False)
    problem_solving = Column(Float, nullable=False)
    communication = Column(Float, nullable=False)
    
    strengths = Column(JSON, default=list)
    weaknesses = Column(JSON, default=list)
    evidence = Column(Text, nullable=False)
    recommendation = Column(String, nullable=False) # e.g., 'Hire', 'Strong Hire', 'No Hire'
    confidence = Column(Float, nullable=False)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    
    application = relationship("Application", back_populates="hiring_report")
