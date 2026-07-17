JOB_EXTRACTION_PROMPT = """
You are an expert technical recruiter AI.
Extract the required skills, preferred skills, and core responsibilities from the following job description.
Return the result as a JSON object with keys: "required_skills" (list), "preferred_skills" (list), "responsibilities" (list).

Job Description:
{description}
"""

RESUME_MATCH_PROMPT = """
You are an expert technical recruiter AI.
Analyze the following resume against the job description.
Extract the candidate's skills, projects, and experience.
Calculate a match score between 0.0 and 100.0.
Return the result as a JSON object with keys: "extracted_skills" (list), "projects" (list), "experience" (list of objects with company, role, duration), and "resume_match_score" (float).

Job Description:
{job_description}

Resume:
{resume_text}
"""
