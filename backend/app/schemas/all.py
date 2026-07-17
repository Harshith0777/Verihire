from pydantic import BaseModel, EmailStr
from typing import List, Optional, Dict, Any
from datetime import datetime

# --- User Schemas ---
class UserBase(BaseModel):
    email: EmailStr
    full_name: str
    role: str # 'recruiter' or 'candidate'

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: str
    created_at: datetime
    class Config:
        from_attributes = True

# --- Job Schemas ---
class JobBase(BaseModel):
    title: str
    company: str
    location: str
    employment_type: str
    experience_level: str
    tech_stack: List[str] = []
    description: str

class JobCreate(JobBase):
    pass

class JobResponse(JobBase):
    id: str
    recruiter_id: str
    required_skills: List[str] = []
    preferred_skills: List[str] = []
    responsibilities: List[str] = []
    created_at: datetime
    is_active: bool
    class Config:
        from_attributes = True

# --- Application Schemas ---
class ApplicationBase(BaseModel):
    resume_url: Optional[str] = None
    github_url: Optional[str] = None
    portfolio_url: Optional[str] = None

class ApplicationCreate(ApplicationBase):
    job_id: str

class ApplicationResponse(ApplicationBase):
    id: str
    job_id: str
    candidate_id: str
    extracted_skills: List[str] = []
    projects: List[str] = []
    experience: List[Dict[str, Any]] = []
    resume_match_score: Optional[float] = None
    status: str
    created_at: datetime
    class Config:
        from_attributes = True

# --- Assessment Schemas ---
class AssessmentResponse(BaseModel):
    id: str
    application_id: str
    problem_statement: str
    requirements: List[str] = []
    candidate_code: Optional[str] = None
    completed_at: Optional[datetime] = None
    score: Optional[float] = None
    class Config:
        from_attributes = True

class AssessmentSubmit(BaseModel):
    candidate_code: str

# --- Interview Schemas ---
class InterviewResponseItem(BaseModel):
    id: str
    ai_question: str
    candidate_answer: Optional[str] = None
    sequence_number: int
    class Config:
        from_attributes = True

class InterviewSessionResponse(BaseModel):
    id: str
    application_id: str
    status: str
    started_at: Optional[datetime] = None
    completed_at: Optional[datetime] = None
    responses: List[InterviewResponseItem] = []
    class Config:
        from_attributes = True

class InterviewAnswerSubmit(BaseModel):
    answer: str

# --- Hiring Report Schemas ---
class HiringReportResponse(BaseModel):
    id: str
    application_id: str
    resume_match: float
    technical_skills: float
    reasoning: float
    problem_solving: float
    communication: float
    strengths: List[str] = []
    weaknesses: List[str] = []
    evidence: str
    recommendation: str
    confidence: float
    created_at: datetime
    class Config:
        from_attributes = True
