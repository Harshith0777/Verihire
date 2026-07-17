from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional, Dict, Any, Literal
from datetime import datetime

# --- User Schemas ---
class UserBase(BaseModel):
    email: EmailStr
    full_name: str
    role: Literal['recruiter', 'candidate']

class UserCreate(UserBase):
    password: str = Field(..., min_length=8)

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(UserBase):
    id: str
    created_at: datetime
    class Config:
        from_attributes = True

# --- Custom Assessment Configuration Schemas ---
class AssessmentBlock(BaseModel):
    id: str
    type: Literal["code_review", "rapid_fire", "three_whys", "live_debugging", "custom"]
    title: str
    config: Dict[str, Any] # e.g., bad_code, tech_stack, core_skill, time_limit, expected_output

class AssessmentConfigRequest(BaseModel):
    job_id: str
    blocks: List[AssessmentBlock]

class AssessmentConfigResponse(BaseModel):
    id: str
    job_id: str
    blocks: List[AssessmentBlock]
    created_at: datetime
    class Config:
        from_attributes = True

# --- Proctoring & Integrity Schemas ---
class BlockTelemetry(BaseModel):
    block_id: str
    tab_switches: int
    pasting_detected: bool
    keystroke_variance: Optional[float]

class BlockSubmissionRequest(BaseModel):
    job_id: str
    candidate_id: str
    block_id: str
    answer: Any
    telemetry: BlockTelemetry
    
class BlockSubmissionResponse(BaseModel):
    success: bool
    ai_assisted_flag: bool
    locked_out: bool

class CandidateListResponse(BaseModel):
    id: str
    name: str
    role: str
    match_score: float
    status: str
    applied: str
    avatar: str
    class Config:
        from_attributes = True

class TokenResponse(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse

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
    created_at: datetime
    is_active: bool
    class Config:
        from_attributes = True

# --- Custom Assessment Configuration Schemas ---
class AssessmentBlock(BaseModel):
    id: str
    type: Literal["code_review", "rapid_fire", "three_whys", "live_debugging", "custom"]
    title: str
    config: Dict[str, Any] # e.g., bad_code, tech_stack, core_skill, time_limit, expected_output

class AssessmentConfigRequest(BaseModel):
    job_id: str
    blocks: List[AssessmentBlock]

class AssessmentConfigResponse(BaseModel):
    id: str
    job_id: str
    blocks: List[AssessmentBlock]
    created_at: datetime
    class Config:
        from_attributes = True

# --- Proctoring & Integrity Schemas ---
class BlockTelemetry(BaseModel):
    block_id: str
    tab_switches: int
    pasting_detected: bool
    keystroke_variance: Optional[float]

class BlockSubmissionRequest(BaseModel):
    job_id: str
    candidate_id: str
    block_id: str
    answer: Any
    telemetry: BlockTelemetry
    
class BlockSubmissionResponse(BaseModel):
    success: bool
    ai_assisted_flag: bool
    locked_out: bool

# --- JD Analysis Schemas ---
class JobAnalyzeRequest(BaseModel):
    job_title: str
    company: str
    experience: str
    job_description: str

class JobAnalyzeResponse(BaseModel):
    skills: List[str]
    experience: str
    difficulty: str
    responsibilities: List[str]
    assessmentBlueprint: List[Dict[str, Any]]
    interviewBlueprint: List[str]
    evaluationCriteria: List[Dict[str, Any]]
    class Config:
        from_attributes = True

# --- Custom Assessment Configuration Schemas ---
class AssessmentBlock(BaseModel):
    id: str
    type: Literal["code_review", "rapid_fire", "three_whys", "live_debugging", "custom"]
    title: str
    config: Dict[str, Any] # e.g., bad_code, tech_stack, core_skill, time_limit, expected_output

class AssessmentConfigRequest(BaseModel):
    job_id: str
    blocks: List[AssessmentBlock]

class AssessmentConfigResponse(BaseModel):
    id: str
    job_id: str
    blocks: List[AssessmentBlock]
    created_at: datetime
    class Config:
        from_attributes = True

# --- Proctoring & Integrity Schemas ---
class BlockTelemetry(BaseModel):
    block_id: str
    tab_switches: int
    pasting_detected: bool
    keystroke_variance: Optional[float]

class BlockSubmissionRequest(BaseModel):
    job_id: str
    candidate_id: str
    block_id: str
    answer: Any
    telemetry: BlockTelemetry
    
class BlockSubmissionResponse(BaseModel):
    success: bool
    ai_assisted_flag: bool
    locked_out: bool

# --- Resume Schemas ---
class ResumeUploadResponse(BaseModel):
    id: str
    candidate_id: str
    resume_url: str
    skills: List[str]
    projects: List[str]
    experience: List[Dict[str, Any]]
    education: List[Dict[str, Any]]
    github_url: Optional[str]
    portfolio_url: Optional[str]

class ResumeMatchRequest(BaseModel):
    job_id: str
    resume_id: str

class ResumeMatchResponse(BaseModel):
    match_percentage: float
    missing_skills: List[str]
    strengths: List[str]
    weaknesses: List[str]

# --- Assessment Schemas ---
class AssessmentGenerateRequest(BaseModel):
    job_id: str

class AssessmentGenerateResponse(BaseModel):
    id: str
    job_id: str
    problem_statement: str
    requirements: List[str]
    class Config:
        from_attributes = True

# --- Custom Assessment Configuration Schemas ---
class AssessmentBlock(BaseModel):
    id: str
    type: Literal["code_review", "rapid_fire", "three_whys", "live_debugging", "custom"]
    title: str
    config: Dict[str, Any] # e.g., bad_code, tech_stack, core_skill, time_limit, expected_output

class AssessmentConfigRequest(BaseModel):
    job_id: str
    blocks: List[AssessmentBlock]

class AssessmentConfigResponse(BaseModel):
    id: str
    job_id: str
    blocks: List[AssessmentBlock]
    created_at: datetime
    class Config:
        from_attributes = True

# --- Proctoring & Integrity Schemas ---
class BlockTelemetry(BaseModel):
    block_id: str
    tab_switches: int
    pasting_detected: bool
    keystroke_variance: Optional[float]

class BlockSubmissionRequest(BaseModel):
    job_id: str
    candidate_id: str
    block_id: str
    answer: Any
    telemetry: BlockTelemetry
    
class BlockSubmissionResponse(BaseModel):
    success: bool
    ai_assisted_flag: bool
    locked_out: bool

class AssessmentSubmitRequest(BaseModel):
    assessment_id: str
    candidate_id: str
    candidate_code: str

class AssessmentSubmitResponse(BaseModel):
    id: str
    score: float
    completed_at: datetime
    class Config:
        from_attributes = True

# --- Custom Assessment Configuration Schemas ---
class AssessmentBlock(BaseModel):
    id: str
    type: Literal["code_review", "rapid_fire", "three_whys", "live_debugging", "custom"]
    title: str
    config: Dict[str, Any] # e.g., bad_code, tech_stack, core_skill, time_limit, expected_output

class AssessmentConfigRequest(BaseModel):
    job_id: str
    blocks: List[AssessmentBlock]

class AssessmentConfigResponse(BaseModel):
    id: str
    job_id: str
    blocks: List[AssessmentBlock]
    created_at: datetime
    class Config:
        from_attributes = True

# --- Proctoring & Integrity Schemas ---
class BlockTelemetry(BaseModel):
    block_id: str
    tab_switches: int
    pasting_detected: bool
    keystroke_variance: Optional[float]

class BlockSubmissionRequest(BaseModel):
    job_id: str
    candidate_id: str
    block_id: str
    answer: Any
    telemetry: BlockTelemetry
    
class BlockSubmissionResponse(BaseModel):
    success: bool
    ai_assisted_flag: bool
    locked_out: bool

# --- Evidence Schemas ---
class EvidenceExtractRequest(BaseModel):
    candidate_id: str
    job_id: str

class EvidenceExtractResponse(BaseModel):
    strengths: List[str]
    weaknesses: List[str]
    evidence_text: str
    missing_evidence: List[str]
    interview_blueprint: List[str]
    class Config:
        from_attributes = True

# --- Custom Assessment Configuration Schemas ---
class AssessmentBlock(BaseModel):
    id: str
    type: Literal["code_review", "rapid_fire", "three_whys", "live_debugging", "custom"]
    title: str
    config: Dict[str, Any] # e.g., bad_code, tech_stack, core_skill, time_limit, expected_output

class AssessmentConfigRequest(BaseModel):
    job_id: str
    blocks: List[AssessmentBlock]

class AssessmentConfigResponse(BaseModel):
    id: str
    job_id: str
    blocks: List[AssessmentBlock]
    created_at: datetime
    class Config:
        from_attributes = True

# --- Proctoring & Integrity Schemas ---
class BlockTelemetry(BaseModel):
    block_id: str
    tab_switches: int
    pasting_detected: bool
    keystroke_variance: Optional[float]

class BlockSubmissionRequest(BaseModel):
    job_id: str
    candidate_id: str
    block_id: str
    answer: Any
    telemetry: BlockTelemetry
    
class BlockSubmissionResponse(BaseModel):
    success: bool
    ai_assisted_flag: bool
    locked_out: bool

# --- Interview Schemas ---
class InterviewGenerateRequest(BaseModel):
    job_id: str
    candidate_id: str

class InterviewGenerateResponse(BaseModel):
    id: str
    job_id: str
    candidate_id: str
    ai_questions: List[str]
    status: str
    class Config:
        from_attributes = True

# --- Custom Assessment Configuration Schemas ---
class AssessmentBlock(BaseModel):
    id: str
    type: Literal["code_review", "rapid_fire", "three_whys", "live_debugging", "custom"]
    title: str
    config: Dict[str, Any] # e.g., bad_code, tech_stack, core_skill, time_limit, expected_output

class AssessmentConfigRequest(BaseModel):
    job_id: str
    blocks: List[AssessmentBlock]

class AssessmentConfigResponse(BaseModel):
    id: str
    job_id: str
    blocks: List[AssessmentBlock]
    created_at: datetime
    class Config:
        from_attributes = True

# --- Proctoring & Integrity Schemas ---
class BlockTelemetry(BaseModel):
    block_id: str
    tab_switches: int
    pasting_detected: bool
    keystroke_variance: Optional[float]

class BlockSubmissionRequest(BaseModel):
    job_id: str
    candidate_id: str
    block_id: str
    answer: Any
    telemetry: BlockTelemetry
    
class BlockSubmissionResponse(BaseModel):
    success: bool
    ai_assisted_flag: bool
    locked_out: bool

class InterviewStartRequest(BaseModel):
    job_id: str
    candidate_id: str

class InterviewStartResponse(BaseModel):
    interview_id: str
    question: str

class InterviewRespondRequest(BaseModel):
    interview_id: str
    answer: str

class InterviewRespondResponse(BaseModel):
    next_question: Optional[str]
    is_complete: bool

# --- Hiring Report Schemas ---
class ReportGenerateRequest(BaseModel):
    job_id: str
    candidate_id: str

class ReportFetchResponse(BaseModel):
    technical_score: float
    integrity_score: float
    evidence: str
    strengths: List[str]
    weaknesses: List[str]
    hiring_recommendation: str
    confidence: float
    class Config:
        from_attributes = True

# --- Custom Assessment Configuration Schemas ---
class AssessmentBlock(BaseModel):
    id: str
    type: Literal["code_review", "rapid_fire", "three_whys", "live_debugging", "custom"]
    title: str
    config: Dict[str, Any] # e.g., bad_code, tech_stack, core_skill, time_limit, expected_output

class AssessmentConfigRequest(BaseModel):
    job_id: str
    blocks: List[AssessmentBlock]

class AssessmentConfigResponse(BaseModel):
    id: str
    job_id: str
    blocks: List[AssessmentBlock]
    created_at: datetime
    class Config:
        from_attributes = True

# --- Proctoring & Integrity Schemas ---
class BlockTelemetry(BaseModel):
    block_id: str
    tab_switches: int
    pasting_detected: bool
    keystroke_variance: Optional[float]

class BlockSubmissionRequest(BaseModel):
    job_id: str
    candidate_id: str
    block_id: str
    answer: Any
    telemetry: BlockTelemetry
    
class BlockSubmissionResponse(BaseModel):
    success: bool
    ai_assisted_flag: bool
    locked_out: bool
# --- Custom Assessment Configuration Schemas ---
class AssessmentBlock(BaseModel):
    id: str
    type: Literal["code_review", "rapid_fire", "three_whys", "live_debugging", "custom"]
    title: str
    config: Dict[str, Any] # e.g., bad_code, tech_stack, core_skill, time_limit, expected_output

class AssessmentConfigRequest(BaseModel):
    job_id: str
    blocks: List[AssessmentBlock]

class AssessmentConfigResponse(BaseModel):
    id: str
    job_id: str
    blocks: List[AssessmentBlock]
    created_at: datetime
    class Config:
        from_attributes = True

# --- Proctoring & Integrity Schemas ---
class BlockTelemetry(BaseModel):
    block_id: str
    tab_switches: int
    pasting_detected: bool
    keystroke_variance: Optional[float]

class BlockSubmissionRequest(BaseModel):
    job_id: str
    candidate_id: str
    block_id: str
    answer: Any
    telemetry: BlockTelemetry
    
class BlockSubmissionResponse(BaseModel):
    success: bool
    ai_assisted_flag: bool
    locked_out: bool

class AssessmentFetchResponse(BaseModel):
    assessment_id: str
    job_id: str
    problem_statement: str
    requirements: List[str]
    blocks: List[AssessmentBlock]
    class Config:
        from_attributes = True

class AssessmentSubmitAnswerRequest(BaseModel):
    assessment_id: str
    question_id: str
    candidate_id: str
    answer: Any
    telemetry: BlockTelemetry

class AssessmentSubmitAnswerResponse(BaseModel):
    success: bool

class AssessmentFinishRequest(BaseModel):
    assessment_id: str
    candidate_id: str

class AssessmentFinishResponse(BaseModel):
    technical_score: float
    evidence: str
    strengths: List[str]
    weaknesses: List[str]
    integrity_score: float
    hiring_recommendation: str

class ChatMessage(BaseModel):
    role: str
    content: str

class ThreeWhysChatRequest(BaseModel):
    core_skill: str
    conversation_history: List[ChatMessage]
    current_answer: str

class ThreeWhysChatResponse(BaseModel):
    response: str

# --- Application Schemas ---
class ApplicationBase(BaseModel):
    job_id: str
    candidate_id: str

class ApplicationCreate(ApplicationBase):
    pass

class ApplicationResponse(ApplicationBase):
    id: str
    status: str
    created_at: datetime
    class Config:
        from_attributes = True

class CandidateListResponse(BaseModel):
    id: str
    name: str
    role: str
    match_score: float
    status: str
    applied: str
    avatar: str
    job_id: Optional[str] = None
