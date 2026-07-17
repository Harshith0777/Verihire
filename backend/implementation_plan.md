# Complete Backend AI Integration Plan

This document outlines the plan to replace the mock data and placeholder functions in the VeriHire backend with actual AI logic using OpenAI.

## User Review Required
> [!IMPORTANT]
> This plan requires integrating the OpenAI API across all core services. You will need to provide a valid `OPENAI_API_KEY` in the backend environment for this to work correctly. The fallback mechanism will still be in place if the API key is not provided, but the core functionality will be simulated.

## Open Questions
- Do you have a specific OpenAI model preference for the new services (e.g., `gpt-4o-mini` or `gpt-4o`)? I plan to use `gpt-4o-mini` for speed and cost-effectiveness unless otherwise specified.
- Should we use the OpenAI API directly using the `openai` python package, or do you prefer to use a framework like `langchain`? (I will default to the `openai` package as it's already present in `intelligence.py`).

## Proposed Changes

### AI Intelligence Layer
The core AI interaction logic will be expanded in `backend/app/ai/intelligence.py` (or potentially split into specific AI service files if it gets too large).

#### [MODIFY] [intelligence.py](file:///c:/Users/B%20Varun%20Goud/.gemini/antigravity-ide/scratch/Verihire/backend/app/ai/intelligence.py)
- **Implement `ResumeIntelligenceService.analyze_resume`**: Use OpenAI to extract structured JSON data from a resume (skills, projects, experience) and compare it against the job description.
- **Add `AssessmentIntelligenceService`**: Create a service to generate coding/scenario assessments tailored to the specific job description and candidate's resume gaps.
- **Add `InterviewIntelligenceService`**: Create a service to dynamically generate technical interview questions based on the job description and candidate's assessment results.
- **Add `EvidenceIntelligenceService`**: Evaluate a candidate's submitted code and interview answers to extract technical evidence (strengths, weaknesses).
- **Add `ReportIntelligenceService`**: Generate a final holistic hiring report and recommendation based on all collected evidence.

---

### Backend Services
Update the core backend services to call the new AI Intelligence Layer instead of returning hardcoded mock data.

#### [MODIFY] [resume_service.py](file:///c:/Users/B%20Varun%20Goud/.gemini/antigravity-ide/scratch/Verihire/backend/app/services/resume_service.py)
- Update `upload_resume` to call `ResumeIntelligenceService.analyze_resume` for parsing the resume text (simulated text extraction for now).
- Update `match_resume` to use AI for calculating the match score and identifying skill gaps instead of hardcoding `85.5`.

#### [MODIFY] [assessment_service.py](file:///c:/Users/B%20Varun%20Goud/.gemini/antigravity-ide/scratch/Verihire/backend/app/services/assessment_service.py)
- Update `generate_assessment` to call `AssessmentIntelligenceService` to generate the problem statement.
- Update `submit_assessment` to use AI to grade the candidate's code submission instead of returning a hardcoded `82.5` score.

#### [MODIFY] [interview_service.py](file:///c:/Users/B%20Varun%20Goud/.gemini/antigravity-ide/scratch/Verihire/backend/app/services/interview_service.py)
- Update `generate_interview` to request dynamically generated questions.
- Update `submit_interview` to use AI to evaluate candidate responses.

#### [MODIFY] [evidence_service.py](file:///c:/Users/B%20Varun%20Goud/.gemini/antigravity-ide/scratch/Verihire/backend/app/services/evidence_service.py)
- Update `extract_evidence` to analyze all data points (resume, assessment, interview) and dynamically generate the strengths/weaknesses.

#### [MODIFY] [report_service.py](file:///c:/Users/B%20Varun%20Goud/.gemini/antigravity-ide/scratch/Verihire/backend/app/services/report_service.py)
- Update `generate_report` to call `ReportIntelligenceService` to output the final AI decision and confidence score.

## Verification Plan
### Automated Tests
- Run backend linting/type-checking (e.g. `mypy`, `flake8`) if available.
- Ensure the FastAPI server can start without syntax errors.

### Manual Verification
- Start the backend server (`uvicorn app.main:app --reload`).
- Use the Swagger UI (`/docs`) or the frontend to trigger the endpoints and verify that the responses contain dynamically generated content instead of the mock placeholders.
- Verify that gracefully falling back to mocks occurs if the `OPENAI_API_KEY` is missing.