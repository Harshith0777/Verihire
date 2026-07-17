from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Dict, Any
from app.ai.groq_client import GroqIntelligenceService

router = APIRouter()

class AnalyzeJobRequest(BaseModel):
    jobDescription: str

@router.post("/analyze-job")
def analyze_job(request: AnalyzeJobRequest):
    if not request.jobDescription.strip():
        raise HTTPException(status_code=400, detail="Job description cannot be empty")
        
    try:
        # Call the Groq AI intelligence service
        result = GroqIntelligenceService.analyze_job(request.jobDescription)
        
        if not result:
            raise HTTPException(status_code=500, detail="Failed to analyze job via Groq")
            
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
