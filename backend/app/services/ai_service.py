import os
import json
import logging
from typing import Dict, Any, List
from groq import Groq

logger = logging.getLogger(__name__)

# Initialize Groq client
client = None
if os.getenv("GROQ_API_KEY"):
    try:
        client = Groq(api_key=os.getenv("GROQ_API_KEY"))
    except Exception as e:
        logger.error(f"Failed to initialize Groq client: {e}")

class AIService:
    @staticmethod
    def _call_groq(system_prompt: str, user_prompt: str, json_format: bool = True):
        global client
        if not client:
            if os.getenv("GROQ_API_KEY"):
                try:
                    client = Groq(api_key=os.getenv("GROQ_API_KEY"))
                except Exception as e:
                    logger.error(f"Failed to initialize Groq client: {e}")
            
        if not client:
            raise Exception("Groq client not initialized (missing GROQ_API_KEY?)")
        
        try:
            kwargs = {
                "model": "llama-3.3-70b-versatile",
                "messages": [
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                "temperature": 0.2
            }
            if json_format:
                kwargs["response_format"] = { "type": "json_object" }
                
            response = client.chat.completions.create(**kwargs)
            content = response.choices[0].message.content
            
            if content and json_format:
                return json.loads(content)
            return content
        except Exception as e:
            logger.error(f"Groq API call failed: {e}")
            raise e

    @staticmethod
    def analyze_job(title: str, company: str, experience: str, description: str) -> Dict[str, Any]:
        system_prompt = """You are VeriHire AI, an expert technical recruiter and assessment architect.
You build evidence-based hiring pipelines.
Analyze the job description and output a JSON object matching this schema EXACTLY:
{
  "skills": ["string", "string"],
  "experience": "string",
  "difficulty": "string",
  "responsibilities": ["string", "string"],
  "assessmentBlueprint": [
      {
        "type": "string (code_review | rapid_fire | live_debugging | three_whys | custom)",
        "title": "string",
        "config": {}
      }
  ],
  "interviewBlueprint": ["string", "string"],
  "evaluationCriteria": [
      {
          "name": "string",
          "weight": number
      }
  ]
}
Make sure evaluationCriteria weights add up to 100.
For assessmentBlueprint config, include relevant keys based on the type (e.g. language, bad_code, expected_output, tech_stack, core_skill, prompt).
Do NOT include any markdown formatting, just pure JSON."""
        
        user_prompt = f"Job Title: {title}\nCompany: {company}\nExperience: {experience}\nDescription:\n{description}"
        return AIService._call_groq(system_prompt, user_prompt, True)

    @staticmethod
    def evaluate_assessment(problem_statement: str, requirements: List[str], answers: List[Dict[str, Any]]) -> Dict[str, Any]:
        system_prompt = """You are VeriHire AI, an expert technical evaluator.
Evaluate the candidate's answers to the assessment blocks.
Output a JSON object matching this schema EXACTLY:
{
  "technical_score": number (0-100),
  "evidence": "string (detailed summary of performance)",
  "strengths": ["string", "string"],
  "weaknesses": ["string", "string"],
  "hiring_recommendation": "string (e.g., Strong Hire, Hire, No Hire)",
  "confidence": number (0.0 to 1.0)
}
Do NOT include any markdown formatting, just pure JSON."""
        
        user_prompt = f"Problem Statement: {problem_statement}\nRequirements: {requirements}\nAnswers:\n{json.dumps(answers, indent=2)}"
        return AIService._call_groq(system_prompt, user_prompt, True)

    @staticmethod
    def start_interview(job_details: str, assessment_report: str) -> str:
        system_prompt = """You are VeriHire AI, an expert technical interviewer.
Based on the job details and the candidate's assessment report, ask the FIRST interview question.
Make it engaging, professional, and targeted to probe one of their weaknesses or dive deeper into a core strength.
Return ONLY the question text."""
        
        user_prompt = f"Job Details:\n{job_details}\n\nAssessment Report:\n{assessment_report}"
        return AIService._call_groq(system_prompt, user_prompt, False)

    @staticmethod
    def respond_interview(job_details: str, interview_history: str, candidate_response: str) -> str:
        system_prompt = """You are VeriHire AI, an expert technical interviewer.
Evaluate the candidate's response in the context of the ongoing interview.
If the interview has reached a logical conclusion (around 3-5 questions total), output EXACTLY "INTERVIEW_COMPLETE".
Otherwise, ask a follow-up question or pivot to another relevant topic based on the job details.
Return ONLY the question text or "INTERVIEW_COMPLETE"."""
        
        user_prompt = f"Job Details:\n{job_details}\n\nInterview History:\n{interview_history}\n\nCandidate Response:\n{candidate_response}"
        return AIService._call_groq(system_prompt, user_prompt, False)

    @staticmethod
    def respond_three_whys(core_skill: str, conversation_history: list, current_answer: str) -> str:
        system_prompt = f"""You are VeriHire AI, an expert technical interviewer testing a candidate on: {core_skill}.
This is a "Three Whys" assessment block where you drill deep into their knowledge.
You have exactly 3 total questions to ask (the initial one was already asked).
If the conversation history already has 2 or more of your follow-up questions, OR if the candidate's answer is perfectly comprehensive, output EXACTLY "COMPLETED".
Otherwise, output a single, sharp follow-up question (a "Why?" or "How exactly?") that challenges their latest answer and probes their depth of understanding.
Return ONLY the question text or "COMPLETED"."""
        
        history_text = "\n".join([f"{msg['role'].upper()}: {msg['content']}" for msg in conversation_history])
        user_prompt = f"History:\n{history_text}\n\nCandidate's latest answer:\n{current_answer}"
        return AIService._call_groq(system_prompt, user_prompt, False)

    @staticmethod
    def analyze_resume(resume_text: str) -> Dict[str, Any]:
        system_prompt = """You are an expert technical recruiter AI.
Analyze the following resume and extract details.
Output EXACTLY this JSON schema:
{
  "extracted_skills": ["string"],
  "projects": ["string"],
  "experience": [{"company": "string", "role": "string", "duration": "string"}],
  "education": [{"institution": "string", "degree": "string", "year": "string"}],
  "github_url": "string or null",
  "portfolio_url": "string or null"
}
Do NOT include markdown formatting."""
        return AIService._call_groq(system_prompt, resume_text, True)

    @staticmethod
    def match_resume(resume_data: Dict[str, Any], job_description: str) -> Dict[str, Any]:
        system_prompt = """You are an expert technical recruiter AI.
Compare the candidate's resume data against the job description.
Output EXACTLY this JSON schema:
{
  "match_score": number (0-100),
  "missing_skills": ["string"],
  "strengths": ["string"],
  "weaknesses": ["string"]
}
Do NOT include markdown formatting."""
        user_prompt = f"Job Description:\n{job_description}\n\nResume Data:\n{json.dumps(resume_data)}"
        return AIService._call_groq(system_prompt, user_prompt, True)
        
    @staticmethod
    def extract_evidence(job_description: str, resume_data: Dict[str, Any], assessment_data: Dict[str, Any], interview_data: Dict[str, Any]) -> Dict[str, Any]:
        system_prompt = """You are an expert technical recruiter AI.
Extract evidence from the candidate's profile to make a hiring recommendation.
Output EXACTLY this JSON schema:
{
  "strengths": ["string"],
  "weaknesses": ["string"],
  "evidence_text": "string",
  "missing_evidence": ["string"],
  "interview_blueprint": ["string"]
}
Do NOT include markdown formatting."""
        user_prompt = f"Job: {job_description}\nResume: {json.dumps(resume_data)}\nAssessment: {json.dumps(assessment_data)}\nInterview: {json.dumps(interview_data)}"
        return AIService._call_groq(system_prompt, user_prompt, True)
